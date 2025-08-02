from fastapi import FastAPI
import uvicorn
from pydantic import BaseModel
import json
import os
import random
import time

import execjs
import requests


info_js_path = r"xhs55.js"
xhs_js = execjs.compile(open(info_js_path, "r", encoding="utf-8").read())

app = FastAPI()


class Product(BaseModel):
    name: str
    price: float


@app.get("/")
def index():
    return "server is running..."


@app.get("/product")
def product(noteId: str = "", xsec_token: str = ""):
    print(noteId)
    cookies = "abRequestId=d6b337bc-4113-575c-9774-c71f061bccbd; a1=190f95861290hc8vy0qtzi3ocufp7f96d0944rzdc50000225449; webId=d095bf53e6c255921ebacbf65ec7577e; gid=yj8ij2Y2JSf0yj8ij2YKy8FuJj8xSYhv8A9ujfS3qlS7i428UWijK4888JJ244j8f4jDjJdY; web_session=040069b7d278312a30b443709b344bd0c66100; webBuild=4.28.5; unread={%22ub%22:%2266b329e4000000000503360d%22%2C%22ue%22:%2266b1b2e90000000005020364%22%2C%22uc%22:23}; xsecappid=xhs-pc-web; acw_tc=56c7852454cf91036ca5cdda1a6702711db07eb0cd78432534a4841641923ed5; websectiga=cf46039d1971c7b9a650d87269f31ac8fe3bf71d61ebf9d9a0a87efb414b816c; sec_poison_id=41cf14b8-7709-4c33-81cb-5fa42b820fce"
    # AB1iUyZc7JzYdYSpVWFU3I4IW3CUwkSjDxwMOlqTOn4r0
    data = get_note_detail(noteId, cookies, xsec_token)
    return data


def get_note_detail(note_id: str, cookies: str, xsec_token: str):
    # 将 cookies 字符串转换为字典
    cookies_dict = {}
    for cookie in cookies.split("; "):
        key, value = cookie.split("=", 1)
        cookies_dict[key] = value

    # 设置请求参数
    data = {"source_note_id": note_id, "image_formats": ["jpg", "webp", "avif"], "extra": {"need_body_topic": "1"},
            "xsec_source": "pc_feed", "xsec_token": xsec_token}

    detail_url = "https://edith.xiaohongshu.com/api/sns/web/v1/feed"
    api = "/api/sns/web/v1/feed"

    # 获取加密参数
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    sign = get_xs(url=api, data=data, a1=cookies_dict.get("a1"))
    # print(sign)
    xs = sign["X-s"]
    xsc = sign["X-s-common"]
    xt = str(sign["X-t"])

    headers = {
        "authority": "edith.xiaohongshu.com",
        "accept": "application/json, text/plain, */*",
        "accept-language": "zh-CN,zh;q=0.9",
        "cache-control": "no-cache",
        "content-type": "application/json;charset=UTF-8",
        "origin": "https://www.xiaohongshu.com",
        "referer": "https://www.xiaohongshu.com/",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36",
        "cookie": cookies,
        "X-S-Common": xsc,
        "X-S": xs,
        "X-T": xt,
    }

    response = requests.post(detail_url, data=payload.encode(), headers=headers)
    res = response.json()
    print(res)

    return {"xs": xs, "xsc": xsc, "xt": xt, "data": res}

# 获取签名信息
def get_xs(url, data, a1):
    with open(info_js_path, encoding="utf-8") as f:
        ctx = execjs.compile(f.read())
    res = ctx.call("getXs", url, data, a1)
    return res


@app.post("/product")
def create_product(product: Product):
    return f'name: {product.name}, price: {product.price}'


if __name__ == '__main__':
    uvicorn.run("app:app", reload=True)

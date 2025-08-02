import json
import os
import random
import time

import execjs
import requests


info_js_path = r"xhs55.js"
xhs_js = execjs.compile(open(info_js_path, "r", encoding="utf-8").read())


# 获取签名信息
def get_xs(url, data, a1):
    with open(info_js_path, encoding="utf-8") as f:
        ctx = execjs.compile(f.read())
    res = ctx.call("getXs", url, data, a1)
    return res




# 获取搜索笔记
def un_collect(note_id: str, cookies: str):
    # 将 cookies 字符串转换为字典
    cookies_dict = {}
    for cookie in cookies.split("; "):
        key, value = cookie.split("=", 1)
        cookies_dict[key] = value
    
    # 设置请求参数
    data = {"note_ids":note_id}

    detail_url = "https://edith.xiaohongshu.com/api/sns/web/v1/note/uncollect"
    api = "/api/sns/web/v1/note/uncollect"

    # 获取加密参数
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    sign = get_xs(url=api, data=data, a1=cookies_dict.get("a1"))
    # print(sign)
    xs = sign["X-s"]
    xsc = sign["X-s-common"]
    xt = str(sign["X-t"])

    # 设置headers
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
    


if __name__ == "__main__":
    note_id = "66d533ca000000001f01d9ab"
    cookies = "abRequestId=94f8e037-0bd7-5905-b55c-87777b603cfc; a1=18ed781490dh2ez3hik35jwu2xvddbnl9osopwhsb50000553265; webId=82fba100cecb33985dca8960adb928a5; gid=yYdfWYy4dfjSyYdfWYy4jlEx8fxJduqx3Tq2MMDVE7JChl28ffDI1U88822qJK28dK0iifS4; customerClientId=213301430973978; x-user-id-pgy.xiaohongshu.com=66b8e282e200000000000001; customer-sso-sid=68c5174107840486789674741edad8cd5075d856; solar.beaker.session.id=1725457620730051284280; access-token-pgy.xiaohongshu.com=customer.ares.AT-68c517410784048604727499f8ilbqsnjafrrcr4; access-token-pgy.beta.xiaohongshu.com=customer.ares.AT-68c517410784048604727499f8ilbqsnjafrrcr4; xsecappid=xhs-pc-web; webBuild=4.33.2; acw_tc=2f2dc90a0abdf44e4875180945da7480c8b49ee10d0fc37afb3e8ba3ac0be7b5; websectiga=59d3ef1e60c4aa37a7df3c23467bd46d7f1da0b1918cf335ee7f2e9e52ac04cf; sec_poison_id=494312dd-6b0f-4d11-9cfa-1c41844428cd; web_session=040069b533bb7ff762815d5de9344b4f1ee061; unread={%22ub%22:%2266c03398000000001e01ac62%22%2C%22ue%22:%2266da8869000000000c01b768%22%2C%22uc%22:33}"

    un_collect(note_id, cookies)

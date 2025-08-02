import json
import os
import random
import time

import requests




# 获取搜索笔记
def get_note_detail():

    
    detail_url = "https://www.xiaohongshu.com/explore/66b615c60000000025031c39?xsec_token=AB_zzoUMPYLh241fCjd-E7A4lnYnFRYMgYxHqUBUGw9IY=&xsec_source=pc_feed"

    # 设置headers
    headers = {
        "accept-language": "zh-CN,zh;q=0.9",
        "cache-control": "no-cache",
        "content-type": "text/html; charset=utf-8",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36",
    }

    response = requests.get(url=detail_url, headers=headers)
    print(response.text)
    


if __name__ == "__main__":
    get_note_detail()

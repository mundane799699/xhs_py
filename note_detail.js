const getXs = require("./xhs55.js");
const axios = require("axios");

async function getNoteDetail(note_id, cookies) {
  const arr = cookies.split("; ");
  // 将arr转换成map
  const map = new Map();
  for (let i = 0; i < arr.length; i++) {
    const key = arr[i].split("=")[0];
    const value = arr[i].split("=")[1];
    map.set(key, value);
  }
  const data = {
    source_note_id: note_id,
    image_formats: ["jpg", "webp", "avif"],
    extra: { need_body_topic: "1" },
    xsec_source: "pc_feed",
    xsec_token: "AB1iUyZc7JzYdYSpVWFU3I4IW3CUwkSjDxwMOlqTOn4r0",
  };

  detail_url = "https://edith.xiaohongshu.com/api/sns/web/v1/feed";
  api = "/api/sns/web/v1/feed";

  sign = getXs(api, data, map.get("a1"));
  xs = sign["X-s"];
  xsc = sign["X-s-common"];
  xt = sign["X-t"].toString();

  const headers = {
    authority: "edith.xiaohongshu.com",
    accept: "application/json, text/plain, */*",
    "accept-language": "zh-CN,zh;q=0.9",
    "cache-control": "no-cache",
    "content-type": "application/json;charset=UTF-8",
    origin: "https://www.xiaohongshu.com",
    referer: "https://www.xiaohongshu.com/",
    "user-agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36",
    cookie: cookies,
    "X-S-Common": xsc,
    "X-S": xs,
    "X-T": xt,
  };

  const res = await axios.post(detail_url, data, {
    headers,
  });
  console.log(JSON.stringify(res.data));
}

// 请事先安装axios和crypto-js
// npm install axios crypto-js
const note_id = "66b59895000000000d030188";
const cookies =
  "abRequestId=e14efee3-e512-5e48-bcee-7d3340dff7ab; a1=19223bd30fdyw4izqnvssalktamaab9jcq1a9gdne50000166530; webId=89daffcfb24ae99c9b86c49c47aa5f14; gid=yjJJqDf4K2SKyjJJqDfq8AkfifvE43uAIhMMyId01T90602800DjVj888yKK2q88djSWK0Yj; x-user-id-pgy.xiaohongshu.com=66b8e282e200000000000001; customerClientId=181081597890792; web_session=040069b533bb7ff76281568ec6344babf06dec; xsecappid=xhs-pc-web; webBuild=4.42.0; websectiga=984412fef754c018e472127b8effd174be8a5d51061c991aadd200c69a2801d6; sec_poison_id=0df3fc41-d2f0-4c09-bc51-1600d5f89078; acw_tc=0821a82f3945db101f9a657a05b0a604d5ce78d37f6395c012469fec5b32d147; unread={%22ub%22:%226728b134000000001d0396f7%22%2C%22ue%22:%22672852c1000000001a0373be%22%2C%22uc%22:19}";
getNoteDetail(note_id, cookies);

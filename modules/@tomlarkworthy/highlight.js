const _17yq7zd = function _1(md){return(
md`# \`highlight()\` values to [roboco-op](https://observablehq.com/d/9ed286bafcced0c3?collection=@tomlarkworthy/robocoop)

Adds a runtime value to the LLM context programatically, closing a feedback loop.

Changes
 
 - 2024-12-28: highlight blobs and if they are images they become image prompts`
)};
const _1bci64m = function _2(highlight,example){return(
highlight(example)
)};
const _kfymm6 = function _example(highlight){return(
{
  number: 42,
  obj: {
    str: "cool"
  },
  fn: highlight
}
)};
const _5re448 = function _example_image(FileAttachment){return(
FileAttachment("sample.png").blob()
)};
const _oq46cp = function _5(highlight,example_image){return(
highlight(example_image)
)};
const _5i4e9o = function _highlight(guessType,encodeImage,html,md,customJsonFormatter){return(
{
  prompt:
    'I would like the existing highlight function to define multiple properties, on is "value" which is already done, and a new one "robocoop" which will return ({type: "highlight", value: <REF TO VALUE>}). Do it in a single call to defineProperties',
  time: 1726209709876
} &&
  (async (value, { max_length = 1000, title = "highlight" } = {}) => {
    value = await value;
    const type = guessType(value);
    let image_url = undefined;
    if (type === "image") {
      image_url = await encodeImage(value);
    }
    return Object.defineProperties(
      html`<details>
<summary><mark>${title}</mark></summary>
${
  type === "json"
    ? md`~~~javascript
${customJsonFormatter(value, { max_length })}
~~~`
    : html`<img src="${image_url}" />`
}
</details>`,
      {
        value: {
          get: () => value
        },
        robocoop: {
          get: () => ({
            type: type,
            value:
              type === "json"
                ? customJsonFormatter(value, { max_length })
                : image_url
          })
        }
      }
    );
  })
)};
const _1g36gik = function _guessType(){return(
{
  prompt:
    'write a better guessType that checks if the value is a blob and if so checks the mime type and if its a PNG (.png), JPEG (.jpeg and .jpg), WEBP (.webp), or non-animated GIF (.gif) returns "image"',
  time: 1735419431197
} &&
  ((value) => {
    if (value instanceof Blob) {
      const mime = value.type.toLowerCase();
      const validImageTypes = [
        "image/png",
        "image/jpeg",
        "image/jpg",
        "image/webp",
        "image/gif"
      ];
      if (validImageTypes.includes(mime)) {
        return "image";
      }
    }
    return "json";
  })
)};
const _1vxdjez = function _customJsonFormatter(){return(
{
  prompt: "Custom JSON formatter that serializes functions and Error objects",
  time: 1726300000000
} &&
  function customJsonFormatter(value, { max_length = 250, indent = 0 } = {}) {
    const INDENT_SPACE = " ".repeat(indent);
    const jsonString = JSON.stringify(
      value,
      (key, val) => {
        if (typeof val === "function") {
          return val.toString();
        }
        if (val instanceof Error) {
          return `Error(\"${val.message}\")`;
        }
        return val;
      },
      2
    );
    // Truncate if too long
    if (jsonString.length > max_length) {
      return jsonString.slice(0, max_length) + "...";
    }

    return jsonString;
  }
)};
const _uh0pod = function _9(md,customJsonFormatter){return(
md`
~~~javascript
${customJsonFormatter({
  name: "Example",
  age: 30,
  error: new Error("dam"),
  greet: function () {
    console.log("Hello!");
  },
  nested: {
    arr: [1, "two", () => {}, { key: "value" }]
  }
})}
~~~`
)};
const _zmt9an = function _encodeImage(){return(
{
  prompt:
    'Can you write the equivelent of this but for javascript. An encode image that takes a blob, looks at the mime type and constructre a value that could be an image_url\n```\nimport base64\nfrom openai import OpenAI\n\nclient = OpenAI()\n\n# Function to encode the image\ndef encode_image(image_path):\n    with open(image_path, "rb") as image_file:\n        return base64.b64encode(image_file.read()).decode("utf-8")\n\n\n# Path to your image\nimage_path = "path_to_your_image.jpg"\n\n# Getting the base64 string\nbase64_image = encode_image(image_path)\n\nresponse = client.chat.completions.create(\n    model="gpt-4o-mini",\n    messages=[\n        {\n            "role": "user",\n            "content": [\n                {\n                    "type": "text",\n                    "text": "What is in this image?",\n                },\n                {\n                    "type": "image_url",\n                    "image_url": {"url": f"data:image/jpeg;base64,{base64_image}"},\n                },\n            ],\n        }\n    ],\n)\n```',
  time: 1735418567409
} &&
  async function encodeImage(blob) {
    if (!(blob instanceof Blob)) {
      throw new TypeError("The provided value is not a Blob.");
    }

    const mimeType = blob.type;
    if (!mimeType.startsWith("image/")) {
      throw new Error("The provided Blob is not an image.");
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result); // This will be a data URL
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }
)};

export default function define(runtime, observer) {
  const main = runtime.module();
  const $def = (pid, name, deps, fn) => {
    main.variable(observer(name)).define(name, deps, fn).pid = pid;
  };
  const fileAttachments = new Map(["sample.png"].map((name) => {
    const module_name = "@tomlarkworthy/highlight";
    const {status, mime, bytes} = window.lopecode.contentSync(module_name + "/" + encodeURIComponent(name));
    const blob_url = URL.createObjectURL(new Blob([bytes], { type: mime}));
    return [name, {url: blob_url, mimeType: mime}]
  }));
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));

  $def("_17yq7zd", null, ["md"], _17yq7zd);  
  $def("_1bci64m", null, ["highlight","example"], _1bci64m);  
  $def("_kfymm6", "example", ["highlight"], _kfymm6);  
  $def("_5re448", "example_image", ["FileAttachment"], _5re448);  
  $def("_oq46cp", null, ["highlight","example_image"], _oq46cp);  
  $def("_5i4e9o", "highlight", ["guessType","encodeImage","html","md","customJsonFormatter"], _5i4e9o);  
  $def("_1g36gik", "guessType", [], _1g36gik);  
  $def("_1vxdjez", "customJsonFormatter", [], _1vxdjez);  
  $def("_uh0pod", null, ["md","customJsonFormatter"], _uh0pod);  
  $def("_zmt9an", "encodeImage", [], _zmt9an);
  return main;
}

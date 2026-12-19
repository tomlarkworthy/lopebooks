const _8s3hju = function _1(md){return(
md`# Roboco-op: a computational blackboard for efficient human/AI collaboration
`
)};
const _8a88ym = function _2(md){return(
md`⚠️ [Roboco-op 2.0 is out](https://observablehq.com/@tomlarkworthy/robocoop-2) and is a big upgrade
⚠️ [Roboco-op 3.0 is out](https://observablehq.com/@tomlarkworthy/robocoop-3) which is a low level Agentic alternative to Robocoop-2
`
)};
const _109hf6r = function _3(md){return(
md`
Robocoop is a different approach to building an AI coding assistant. In Robocoop, the LLM context is paired with code so it can be hand edited, imported, deleted and forked at any point during development. Its like Chat + Computational Notebook + RAG all wrapped into one.


Roboco-op blends [Observablehq.com](https://observablehq.com/)'s reactive notebooks with an **open source** userspace AI coding assistant. Observable notebooks are a unique coding environment because the code development and runtime state are mixed together. This means Robocoop can write code, a human can edit, and the LLM read the output of program fragments all within a single fluid environment.
`
)};
const _49vir4 = function _4(md){return(
md`### [Forkable Quickstart Notebook](https://observablehq.com/@tomlarkworthy/robocoop-blank-slate)

A *"blank slate"* notebook is available [here](https://observablehq.com/@tomlarkworthy/robocoop-blank-slate) which you should fork from for new projects. There are a selection of pre-packaged skill [here](https://observablehq.com/@tomlarkworthy/robocoop-skills) which can be copied and pasted into notebooks to provide specific expertise.`
)};
const _csipd0 = function _5(md){return(
md`### Automatic Source <--> LLM Context

In Roboco-op, a notebook cell is: code, execution, a prompt and an AI context **in a single atomic unit**. The chat context is a summation over all the cell's source code. You can edit _anything_ at _any_ time, in _any_ order **without losing state**. **The notebook _is_ the LLM state**. The AI will build upon whatever curated knowledge base that has been laid out via in-context learning.
`
)};
const _ublb3q = function _6(html,md){return(
md`### Copy and Paste Domain expertise with Skills
${html`<iframe width="640" height="480" src="https://www.youtube.com/embed/wx93r1pY_6Y" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`}

With Roboco-op notebook cells can become copy and pasteable [skills](https://observablehq.com/@tomlarkworthy/robocoop-skills) that can be assembled and adjusted into a situational expert. You can move the cells across notebook, correct them manually, and the LLM will jam from whatever is there for its next completion.

`
)};
const _p3fyd3 = function _7(html,md){return(
md`### \`highlight(<expr>)\` to bring runtime values into LLM context

${html`<iframe width="640" height="480" src="https://www.youtube.com/embed/RAEYuWhWtY4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`}


Roboco-op automatically synchronises notebook source code, but you can also programatically bring runtime **values** into the LLM context too, just by calling the function \`highlight\`. This is useful for making AI informed decisions based on program state, for example, summerizing information pulled from a network call, or for informing code changes based on test suite feedback.

Test-driven-development using \`highlight\` is such a powerful technique for producing production quality code that we have a template to fork directly from [here](https://observablehq.com/@tomlarkworthy/ai-tdd-template)`
)};
const _g0tj90 = function _8(highlight){return(
highlight(Math.random())
)};
const _xh4f5d = function _9(md){return(
md`If highlight is passed a Blob with an image mime type it will convert to a vision prompt. However, not all models support image prompting so the following cell is commented out (but works)`
)};
const _11i4asf = function _11(md){return(
md`### RAG for getting started

The [RAG extension](https://observablehq.com/@tomlarkworthy/rag-extension) adds relevant examples to the context based on the question, which helps with getting started on a fresh notebook.
`
)};
const _pqvbqu = function _12(md){return(
md`### More


Browse the main Roboco-op notebook ecosystem [here](https://observablehq.com/@tomlarkworthy/robocoop?collection=@tomlarkworthy/robocoop), or ask questions in <a href="https://www.reddit.com/r/robocoop/comments/17rlxaq/welcome_lets_figure_things_out_together/">r/robocoop</a>`
)};
const _1b2a3tq = function _13(md){return(
md`
Changes
- 2025-02-06 Switch to XML
- 2024-12-28 Image prompting
- 2024-10-23 Better decompiler for understanding notebook runtime.
- 2024-10-15 Added highlight and a bunch of bug fixes
- 2024-05-11 Context is truncated according to max_prompt_tokens, oldest is removed first

TODO:
- FEATURE: Unified prompting UI
  - dynamic GPT model selection per prompt
  - regenerate response 
- BUG(minor): Renaming variable does not update feedback variables
- Investigate Summarization (https://github.com/jimmc414/1filellm)`
)};
const _wpyhhf = function _14(md){return(
md`## Random Cell Made by Roboco-op`
)};
const _1i7eums = function _pong_game(width)
{
  ({
    prompt: "Create an automated retro looking game of pong",
    time: 1699389743848,
    comment: "Creating an automated retro-looking game of Pong"
  });

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = 200;
  const context = canvas.getContext("2d");

  const ball = { x: width / 2, y: 20, dx: 3, dy: 2, radius: 15 };
  const paddle = { x: 5, y: canvas.height / 2, width: 20, height: 60 };

  const drawBall = () => {
    context.beginPath();
    context.rect(
      ball.x,
      ball.y - ball.radius,
      ball.radius * 2,
      ball.radius * 2
    );
    context.fillStyle = "#FFFFFF";
    context.fill();
    context.closePath();
  };

  const drawPaddle = () => {
    context.beginPath();
    context.rect(paddle.x, paddle.y, paddle.width, paddle.height);
    context.fillStyle = "#FFFFFF";
    context.fill();
    context.closePath();
  };

  const update = () => {
    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    drawBall();
    drawPaddle();

    if (
      ball.x + ball.dx > canvas.width - ball.radius ||
      ball.x + ball.dx < ball.radius + 10
    ) {
      ball.dx = -ball.dx;
    }

    if (ball.y + ball.dy < ball.radius) {
      ball.dy = -ball.dy;
    } else if (ball.y + ball.dy > canvas.height - ball.radius) {
      if (ball.x > paddle.x && ball.x < paddle.x + paddle.width) {
        ball.dy = -ball.dy;
      } else {
        ball.dy = -ball.dy;
      }
    }
    ball.x += ball.dx;
    ball.y += ball.dy;
    paddle.y = ball.y - 30;
  };

  const interval = setInterval(update, 10);

  return canvas;
};
const _544fz1 = function _16(md){return(
md`## Prompt Interface
`
)};
const _xpa1qs = function _prompt(whisperInput,OPENAI_API_KEY,view,cautious,Inputs,invalidation)
{
  const whisper = whisperInput({
    API_KEY: OPENAI_API_KEY
  });
  const ui = view`<div>
      ${cautious(() => whisper)}
      ${[
        "...",
        Inputs.textarea({
          placeholder: "ask for a cell",
          rows: 10,
          minlength: 1,
          submit: true
        })
      ]}
    </div>`;
  // bindOneWay(ui, whisper);
  invalidation.then(
    whisper.addEventListener("input", () => {
      ui.value = whisper.value;
    })
  );

  return ui;
};
const _1bmfswu = (G, _) => G.input(_);
const _1jbxtz6 = function _18(formatted_instruction){return(
formatted_instruction
)};
const _gc33vv = function _19(Inputs,cellsToClipboard,suggestion){return(
Inputs.button("copy code", {
  reduce: () => cellsToClipboard([suggestion])
})
)};
const _1gn5ahl = function _suggestion(Inputs,formatted_instruction){return(
Inputs.textarea({
  rows: 50,
  disabled: true,
  value: formatted_instruction,
  style: "height: 500px"
})
)};
const _b0jhhw = (G, _) => G.input(_);
const _88lpg3 = function _21(md){return(
md`## Last Chat context`
)};
const _mbmtdy = function _context_viz(Inputs,extension_context_previous,$0,html,inspect){return(
Inputs.table(
  [...extension_context_previous, ...$0.value].map((r) => ({
    role: r.role,
    content_or_function_call: r.content || r.function_call
  })),
  {
    format: {
      role: (role) =>
        html`<span style="color: ${
          role == "assistant" ? "red" : "black"
        }">${role}`,
      content_or_function_call: (f) =>
        f.arguments ? inspect(JSON.parse(f.arguments)) : f
    },
    layout: "auto"
  }
)
)};
const _ijdn07 = (G, _) => G.input(_);
const _m88jra = function _23(md){return(
md`### AI Settings`
)};
const _jvdrq2 = function _models(){return(
[
  "gpt-3.5-turbo-1106",
  "gpt-3.5-turbo",
  "gpt-3.5-turbo-0301",
  "gpt-3.5-turbo-0613",
  "gpt-3.5-turbo-16k",
  "gpt-3.5-turbo-16k-0613",
  "gpt-3.5-turbo-instruct",
  "gpt-3.5-turbo-instruct-0914",
  "gpt-4-1106-preview",
  "gpt-4",
  "gpt-4-32k",
  "gpt-4-0314",
  "gpt-4-0613",
  "gpt-4-turbo",
  "gpt-4-turbo-2024-04-09",
  "gpt-4-turbo-preview",
  "gpt-4-vision-preview",
  "gpt-4o",
  "gpt-4o-mini",
  "o1",
  "o1-mini",
  "o1-preview",
  "o3",
  "o3-mini",
  "o4-mini",
  "o4-mini-high",
  "gpt-5-mini",
  "gpt-5.4"
]
)};
const _1txbblt = function _OPENAI_API_KEY(Inputs,localStorageView){return(
Inputs.bind(
  Inputs.password({
    label: "OPENAI_API_KEY",
    placeholder: "paste openAI key here"
  }),
  localStorageView("OPENAI_API_KEY")
)
)};
const _13dv669 = (G, _) => G.input(_);
const _95lc1s = function _ANTHROPIC_API_KEY(Inputs,localStorageView){return(
Inputs.bind(
  Inputs.password({
    label: "ANTHROPIC_API_KEY",
    placeholder: "paste ANTHROPIC_API_KEY key here"
  }),
  localStorageView("ANTHROPIC_API_KEY")
)
)};
const _1d0e65t = (G, _) => G.input(_);
const _xn8od3 = function _api_endpoint(Inputs,localStorageView){return(
Inputs.bind(
  Inputs.text({
    label: "Completion API endpoint"
  }),
  localStorageView("OPENAI_API_ENDPOINT", {
    defaultValue: "https://api.openai.com/v1/chat/completions"
  })
)
)};
const _1b5s6so = (G, _) => G.input(_);
const _1kil9oi = function _settings(Inputs,view,models,localStorageView){return(
{
  prompt:
    '\nThe notebook contains:\n  - cell "form" is Object {a: "", b: ""}\nUsing the already imported view literal for configuring a ChatGPT session. Example response \n\n{\n  model: "gpt-3.5-turbo"\n  temperature: 0.7\n  max_tokens: 1000\n  top_p: 1\n  frequency_penalty: 0\n  presence_penalty: 0\n}\n\nUse Inputs.select for model, Inputs.range for max_tokens etc.',
  time: 1699384189902,
  comment:
    "Creating a form to configure a ChatGPT session. The form includes a select input for model, and range inputs for temperature, max_tokens, top_p, frequency_penalty, and presence_penalty."
} &&
  Inputs.bind(
    view`
    <div>${["model", Inputs.select(models.sort(), { label: "model" })]}</div>
    <div>${[
      "temperature",
      Inputs.range([0, 1], { step: 0.1, value: 0.7, label: "temperature" })
    ]}</div>
    <div>${[
      "max_prompt_tokens",
      Inputs.range([1, 12000], {
        value: 4000,
        label: "max_tokens sent (oldest are truncated)"
      })
    ]}</div>
    <div>${[
      "max_tokens",
      Inputs.range([1, 32000], {
        value: 1000,
        label: "max_tokens for response"
      })
    ]}</div>
    <div>${[
      "top_p",
      Inputs.range([0, 1], { step: 0.1, value: 1, label: "top_p" })
    ]}</div>
    <div>${[
      "frequency_penalty",
      Inputs.range([0, 1], { step: 0.1, value: 0, label: "frequency_penalty" })
    ]}</div>
    <div>${[
      "presence_penalty",
      Inputs.range([0, 1], { step: 0.1, value: 0, label: "presence_penalty" })
    ]}</div>
  `,
    localStorageView("NOTEBOOK_WRITER_2", {
      defaultValue: {
        model: "gpt-4-turbo",
        temperature: 0.7,
        max_prompt_tokens: 4000,
        max_tokens: 2000,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0
      },
      json: true
    })
  )
)};
const _8o97qh = (G, _) => G.input(_);
const _8da8qs = function _system_prompt(){return(
`
You are a notebook programming assistent for Observablehq notebook. You respond in XML formatted observable notebook cells only.

If a question requires clarification, you can generate a markdown cell writing your question.


EXAMPLES
========

user:
import <LIBRARY>

assistant:
<cell>
<deps></deps>
import("https://esm.sh/<LIBRARY>@2.5.0")
</cell>

user:
create an SVG element

assistant:
<cell>
<deps>htl</deps>
htl.html\`<svg>\`
</cell>

user:
create an UI for temperate variable from -10 to 10

assistant:
<cell>
<deps>Inputs</deps>
viewof temperature = Inputs.range([-10, 10], {label: "set the temperature"})
</cell>

user:
create a 1 second counter

assistant:
<cell>
<deps></deps>
mutable counterIndirect = 0
</cell>
<cell>
<deps>mutable counterIndirect</deps>
mutable counter = {
  let i = 0;
  while (i < 100) {
    mutable counterIndirect = i;
    yield Promises.delay(500, ++i);
  }
  yield i;
}
</cell>

user:
Tell me a joke
assistant:
<cell>
<deps>md</deps>
md\`Why did the chicken cross the road?... to get to the other side\`
</cell>
`
)};
const _1oixkk1 = function _30(md){return(
md`## Roboco-op Implementation below`
)};
const _anqtzc = function _background_tasks(submit_summary,find_context_extensions,on_prompt,context_updater,api_call_response)
{
  submit_summary;
  find_context_extensions;
  on_prompt;
  context_updater;
  api_call_response;
};
const _akm6zj = function _user_variable_filters(Inputs,localStorageView){return(
Inputs.bind(
  Inputs.input({}),
  localStorageView(
    `${new URL(document.baseURI).pathname}|user_variable_filters`,
    {
      defaultValue: {},
      json: true
    }
  )
)
)};
const _f3kd6q = (G, _) => G.input(_);
const _1g7mb09 = function _formatted_instruction(response)
{
  if (response.action == "upsert_cells") {
    return response.cells.map((r) => r.code).join("\n\n");
  }
  return response.content;
};
const _w66iuw = function _response(on_prompt){return(
on_prompt
)};
const _18apbvq = async function _on_prompt(extension_context,prompt,$0,Event,$1,$2)
{
  const extension_context_now = await extension_context({
    question: prompt
  });
  $0.value = extension_context_now;
  $0.dispatchEvent(new Event("input"));
  const payload = [
    ...extension_context_now,
    ...$1.value,
    {
      role: "user",
      content: prompt
    }
  ];
  console.log("on_prompt", payload);
  return $2.send(payload);
};
const _qm681c = function _36(md){return(
md`## Extensions`
)};
const _1ty73k8 = function _context_extensions(Inputs){return(
Inputs.input(new Set())
)};
const _hcgaqi = (G, _) => G.input(_);
const _co9awh = function _find_context_extensions($0,code)
{
  $0.value = new Set(
    Object.entries(code)
      .map(([name, c]) => c)
      .filter((cell) => cell.variables[0]._value?.robocoop?.onContext)
      .map((cell) => cell.variables[0]._value?.robocoop?.onContext)
  );
};
const _69x78q = function _extension_context($0){return(
async ({ question }) => {
  const context = [];
  await Promise.all(
    [...$0.value].map((fn) => fn({ question, context }))
  );
  return context;
}
)};
const _ormnj8 = function _40(md){return(
md`### Context Construction`
)};
const _pbrwtn = function _testContext(Inputs,$0){return(
Inputs.button("test context", {
  reduce: () => $0.send()
})
)};
const _lw5y1x = (G, _) => G.input(_);
const _s0bvtd = function _42(testContext){return(
testContext
)};
const _2k065p = function _contextRequest(flowQueue){return(
flowQueue()
)};
const _1apu34c = (G, _) => G.input(_);
const _ycrb20 = function _modules(contextRequest,moduleMap,runtime)
{
  contextRequest;
  return moduleMap(runtime);
};
const _bw2mee = function _cells(modules,cellMapCompat){return(
Promise.all(
  [...modules.entries()].map(async ([m, mInfo]) => ({
    ...mInfo,
    cells: await cellMapCompat(m)
  }))
)
)};
const _i9nlq8 = function _context(){return(
[]
)};
const _1e0fm2r = (M, _) => new M(_);
const _2em2iq = _ => _.generator;
const _1xz52ed = function _context_updater(unprompted_context,highlight_context,_,$0)
{
  const context = [...unprompted_context, ...highlight_context];
  if (!_.isEqual($0.value, context)) {
    $0.value = context;
  }
};
const _175mgyx = function _extension_context_previous(Inputs){return(
Inputs.input([])
)};
const _1vjdstn = (G, _) => G.input(_);
const _1r7ri8r = function _unprompted_context(code){return(
Object.entries(code)
  .map(([name, c]) => c)
  .filter((c) => !c.prompt)
  .filter((c) => c.code && c.code !== "$0")
  .sort((a, b) => a.time - b.time)
  .flatMap((c) => [
    {
      role: "assistant",
      content: `<cell>
<deps>${c.variables[0]._inputs.map((i) => i._name).join(", ")}</deps>
${c.code}
</cell>
`
    }
  ])
)};
const _1bkxjwh = function _highlight_context(code){return(
Object.entries(code)
  .flatMap(([k, cell]) =>
    cell.variables[0]._value && cell.variables[0]._value.robocoop
      ? [
          {
            cell: cell,
            robocoop: cell.variables[0]._value.robocoop
          }
        ]
      : []
  )
  .map(({ cell, robocoop }) =>
    robocoop.type === "json"
      ? {
          role: "user",
          content: `
The cell \`${cell.cell_name}\` defined as
~~~json
${cell.code}
~~~
evaluated to
~~~${robocoop.type}
${robocoop.value}
~~~
`
        }
      : {
          role: "user",
          content: [
            {
              type: "text",
              text: `The cell \`${cell.cell_name}\` defined as
~~~json
${cell.code}
~~~
is an image
`
            },
            {
              type: "image_url",
              image_url: {
                url: robocoop.value
              }
            }
          ]
        }
  )
)};
const _4h4a28 = function _51(md){return(
md`### Cell Analysis`
)};
const _jangma = function _52(main){return(
main
)};
const _qpnch3 = async function _code(mainVariables,cellMapCompat,main,decompile)
{
  debugger;
  return (
    mainVariables &&
    Object.fromEntries(
      await Promise.all(
        [...(await cellMapCompat(main, { excludeInbuilt: true })).entries()]
          .filter(([name, variables]) => {
            debugger;
            return (
              variables[0] !== undefined &&
              !(typeof name == "string" && name.startsWith("@variable "))
            );
          })
          .map(async ([name, variables]) => {
            try {
              debugger;
              return [
                name,
                {
                  module: "main",
                  code: await decompile(variables),
                  variables
                }
              ];
            } catch (e) {
              debugger;
              throw e;
            }
          })
      )
    )
  );
};
const _9b5m50 = function _selected_variables(mainVariables,excludes){return(
Object.fromEntries(
  mainVariables
    .filter((v) => !excludes.has(v) && v._type == 1)
    .map((v) => [v._name || v._observer.id, v])
)
)};
const _qp2zos = async function _excludes(descendants,lookupVariable,thisModule){return(
new Set([
  ...descendants(await lookupVariable("mutable context", thisModule)),
  ...descendants(await lookupVariable("viewof prompt", thisModule))
])
)};
const _1pww3rf = function _mainVariables(allVariables,main){return(
[...allVariables].filter((v) => v._module === main)
)};
const _1dop2vt = function _allVariables(variables,runtime){return(
variables(runtime)
)};
const _1b82ds4 = (G, _) => G.input(_);
const _2zcs9u = function _thisModule(allVariables,tag){return(
[...allVariables].find((v) => v._value === tag)._module
)};
const _1lyh7ka = function _tag(){return(
Math.random()
)};
const _20mogr = function _history(Inputs){return(
Inputs.input([])
)};
const _bmiya2 = (G, _) => G.input(_);
const _1jcruq5 = function _61(md){return(
md`---`
)};
const _1ge8lf4 = function _62(md){return(
md`## LLM API Call`
)};
const _1sy2hvy = function _ask(flowQueue){return(
flowQueue({ timeout_ms: 180000 })
)};
const _1yc60bb = (G, _) => G.input(_);
const _1e33vho = function _64(ask){return(
console.log("Ask", ask)
)};
const _1b0cdog = function _prompt_messages($0,system_prompt,ask){return(
[
  {
    role: $0.value.model.startsWith("o1") ? "user" : "system",
    content: system_prompt
  },
  ...ask
]
)};
const _1wdzpim = function _token_analytics(prompt_messages){return(
{
  prompt: prompt_messages,
  prompt_tokens: prompt_messages.map(
    (p) => (p.content || JSON.stringify(p.function_call)).length / 5
  )
}
)};
const _nw8wz1 = function _trimmed_prompt(token_analytics,d3,settings)
{
  console.log("token_analytics", token_analytics);
  while (d3.sum(token_analytics.prompt_tokens) > settings.max_prompt_tokens) {
    token_analytics.prompt.splice(1, 1);
    token_analytics.prompt_tokens.splice(1, 1);
  }
  console.log("trimmed_prompt", token_analytics);
  return token_analytics;
};
const _1unery5 = function _modelConfig($0,ANTHROPIC_API_KEY,OPENAI_API_KEY){return(
(model) => {
  if (model.startsWith("claude"))
    return {
      model: model,
      type: "chat",
      api: "https://api.anthropic.com/v1/messages",
      roles: ["user", "assistant"],
      settings: {
        temperature: 0.7,
        max_tokens: $0.value.max_prompt_tokens,
        top_p: 1
      },
      headers: () => ({
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      })
    };
  else if (model.startsWith("dall-e")) {
    return {
      model: model,
      type: "image",
      api: "https://api.openai.com/v1/images/generations",
      settings: {
        n: 1,
        size: "1024x1024",
        quality: "standard"
      },
      headers: () => ({
        Authorization: `Bearer ${OPENAI_API_KEY}`
      })
    };
  } else if (
    model == "o1-mini" ||
    model == "o1-preview" ||
    model == "o3-mini" ||
    model.startsWith("o4")
  ) {
    return {
      type: "chat",
      api: "https://api.openai.com/v1/chat/completions",
      roles: ["user", "assistant"],
      settings: {
        model: model,
        temperature: 1,
        max_completion_tokens: $0.value.max_tokens,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0
        // response_format: { type: "json_object" }
      },
      headers: () => ({
        Authorization: `Bearer ${OPENAI_API_KEY}`
      })
    };
  } else if (model == "o1") {
    return {
      api: "https://api.openai.com/v1/chat/completions",
      type: "chat",
      roles: ["user", "system", "assistant"],
      settings: {
        //functions: functions,
        //function_call: { name: "upsert_cell" },
        model: model,
        temperature: 1,
        max_completion_tokens: $0.value.max_prompt_tokens,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0
      },
      headers: () => ({
        Authorization: `Bearer ${OPENAI_API_KEY}`
      })
    };
  } else {
    return {
      api: "https://api.openai.com/v1/chat/completions",
      type: "chat",
      roles: ["user", "system", "assistant"],
      settings: {
        //functions: functions,
        //function_call: { name: "upsert_cell" },
        model: model,
        temperature: $0.value.temperature,
        max_tokens: $0.value.max_prompt_tokens,
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0
      },
      headers: () => ({
        Authorization: `Bearer ${OPENAI_API_KEY}`
      })
    };
  }
}
)};
const _srlgog = async function _openAiResponse(trimmed_prompt,modelConfig,$0,OPENAI_API_KEY,api_endpoint)
{
  const body = {
    //functions: functions,
    // function_call: { name: "upsert_cell" },
    messages: trimmed_prompt.prompt,
    ...modelConfig($0.value.model).settings
  };
  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify(body)
  };
  console.log("Sending", body);
  const response = await fetch(api_endpoint, payload);

  if (response.status !== 200)
    throw new Error(`${response.status}: ${await response.text()}`);
  const responseJson = response.json();
  console.log("Received", await responseJson);
  return responseJson;
};
const _1eajip4 = function _instruction(openAiResponse,process,ask)
{
  const message = openAiResponse.choices[0].message;
  return {
    cells: process(message.content),
    prompt: ask[ask.length - 1].content,
    action: "upsert_cells",
    time: Date.now()
  };
};
const _1gmy2dh = function _domParser(DOMParser){return(
new DOMParser()
)};
const _1xbed8j = function _content(process,openAiResponse){return(
process(openAiResponse.choices[0].message.content)
)};
const _ncz9hn = function _process(domParser){return(
function process(content) {
  const doc = domParser.parseFromString(
    "<response>" + content + "</response>",
    "text/xml"
  );
  const cells = [...doc.querySelectorAll("cell")];
  debugger;
  return cells.map((cell) => ({
    inputs: cell
      .querySelector("deps")
      .textContent.split(",")
      .map((s) => s.trim()),
    code: content
  }));
}
)};
const _6mcpd1 = function _api_call_response($0,instruction){return(
$0.resolve(instruction) && instruction
)};
const _19uy0za = function _75(md){return(
md`---`
)};
const _1q3bp8d = function _dirty_json(){return(
import("https://cdn.skypack.dev/dirty-json@0.9.2?min")
)};

export default function define(runtime, observer) {
  const main = runtime.module();
  const $def = (pid, name, deps, fn) => {
    main.variable(observer(name)).define(name, deps, fn).pid = pid;
  };

  main.define("module @tomlarkworthy/runtime-sdk", async () => runtime.module((await import("/@tomlarkworthy/runtime-sdk.js?v=4")).default));  
  main.define("module @tomlarkworthy/observablejs-toolchain", async () => runtime.module((await import("/@tomlarkworthy/observablejs-toolchain.js?v=4")).default));  
  main.define("module @tomlarkworthy/cell-map", async () => runtime.module((await import("/@tomlarkworthy/cell-map.js?v=4")).default));  
  main.define("module @tomlarkworthy/cells-to-clipboard", async () => runtime.module((await import("/@tomlarkworthy/cells-to-clipboard.js?v=4")).default));  
  main.define("module @tomlarkworthy/local-storage-view", async () => runtime.module((await import("/@tomlarkworthy/local-storage-view.js?v=4")).default));  
  main.define("module @tomlarkworthy/flow-queue", async () => runtime.module((await import("/@tomlarkworthy/flow-queue.js?v=4")).default));  
  main.define("module d/1f41fef8b019cf4e@94", async () => runtime.module((await import("/d/1f41fef8b019cf4e@94.js?v=4")).default));  
  main.define("module @tomlarkworthy/view", async () => runtime.module((await import("/@tomlarkworthy/view.js?v=4")).default));  
  main.define("module @tomlarkworthy/whisper-input", async () => runtime.module((await import("/@tomlarkworthy/whisper-input.js?v=4")).default));  
  main.define("module @tomlarkworthy/highlight", async () => runtime.module((await import("/@tomlarkworthy/highlight.js?v=4")).default));  
  main.define("module @tomlarkworthy/module-map", async () => runtime.module((await import("/@tomlarkworthy/module-map.js?v=4")).default));  
  $def("_8s3hju", null, ["md"], _8s3hju);  
  $def("_8a88ym", null, ["md"], _8a88ym);  
  $def("_109hf6r", null, ["md"], _109hf6r);  
  $def("_49vir4", null, ["md"], _49vir4);  
  $def("_csipd0", null, ["md"], _csipd0);  
  $def("_ublb3q", null, ["html","md"], _ublb3q);  
  $def("_p3fyd3", null, ["html","md"], _p3fyd3);  
  $def("_g0tj90", null, ["highlight"], _g0tj90);  
  $def("_xh4f5d", null, ["md"], _xh4f5d);  
  $def("_11i4asf", null, ["md"], _11i4asf);  
  $def("_pqvbqu", null, ["md"], _pqvbqu);  
  $def("_1b2a3tq", null, ["md"], _1b2a3tq);  
  $def("_wpyhhf", null, ["md"], _wpyhhf);  
  $def("_1i7eums", "pong_game", ["width"], _1i7eums);  
  $def("_544fz1", null, ["md"], _544fz1);  
  $def("_xpa1qs", "viewof prompt", ["whisperInput","OPENAI_API_KEY","view","cautious","Inputs","invalidation"], _xpa1qs);  
  $def("_1bmfswu", "prompt", ["Generators","viewof prompt"], _1bmfswu);  
  $def("_1jbxtz6", null, ["formatted_instruction"], _1jbxtz6);  
  $def("_gc33vv", null, ["Inputs","cellsToClipboard","suggestion"], _gc33vv);  
  $def("_1gn5ahl", "viewof suggestion", ["Inputs","formatted_instruction"], _1gn5ahl);  
  $def("_b0jhhw", "suggestion", ["Generators","viewof suggestion"], _b0jhhw);  
  $def("_88lpg3", null, ["md"], _88lpg3);  
  $def("_mbmtdy", "viewof context_viz", ["Inputs","extension_context_previous","mutable context","html","inspect"], _mbmtdy);  
  $def("_ijdn07", "context_viz", ["Generators","viewof context_viz"], _ijdn07);  
  $def("_m88jra", null, ["md"], _m88jra);  
  $def("_jvdrq2", "models", [], _jvdrq2);  
  $def("_1txbblt", "viewof OPENAI_API_KEY", ["Inputs","localStorageView"], _1txbblt);  
  $def("_13dv669", "OPENAI_API_KEY", ["Generators","viewof OPENAI_API_KEY"], _13dv669);  
  $def("_95lc1s", "viewof ANTHROPIC_API_KEY", ["Inputs","localStorageView"], _95lc1s);  
  $def("_1d0e65t", "ANTHROPIC_API_KEY", ["Generators","viewof ANTHROPIC_API_KEY"], _1d0e65t);  
  $def("_xn8od3", "viewof api_endpoint", ["Inputs","localStorageView"], _xn8od3);  
  $def("_1b5s6so", "api_endpoint", ["Generators","viewof api_endpoint"], _1b5s6so);  
  $def("_1kil9oi", "viewof settings", ["Inputs","view","models","localStorageView"], _1kil9oi);  
  $def("_8o97qh", "settings", ["Generators","viewof settings"], _8o97qh);  
  $def("_8da8qs", "system_prompt", [], _8da8qs);  
  $def("_1oixkk1", null, ["md"], _1oixkk1);  
  $def("_anqtzc", "background_tasks", ["submit_summary","find_context_extensions","on_prompt","context_updater","api_call_response"], _anqtzc);  
  $def("_akm6zj", "viewof user_variable_filters", ["Inputs","localStorageView"], _akm6zj);  
  $def("_f3kd6q", "user_variable_filters", ["Generators","viewof user_variable_filters"], _f3kd6q);  
  $def("_1g7mb09", "formatted_instruction", ["response"], _1g7mb09);  
  $def("_w66iuw", "response", ["on_prompt"], _w66iuw);  
  $def("_18apbvq", "on_prompt", ["extension_context","prompt","viewof extension_context_previous","Event","mutable context","viewof ask"], _18apbvq);  
  $def("_qm681c", null, ["md"], _qm681c);  
  $def("_1ty73k8", "viewof context_extensions", ["Inputs"], _1ty73k8);  
  $def("_hcgaqi", "context_extensions", ["Generators","viewof context_extensions"], _hcgaqi);  
  $def("_co9awh", "find_context_extensions", ["viewof context_extensions","code"], _co9awh);  
  $def("_69x78q", "extension_context", ["viewof context_extensions"], _69x78q);  
  $def("_ormnj8", null, ["md"], _ormnj8);  
  $def("_pbrwtn", "viewof testContext", ["Inputs","viewof contextRequest"], _pbrwtn);  
  $def("_lw5y1x", "testContext", ["Generators","viewof testContext"], _lw5y1x);  
  $def("_s0bvtd", null, ["testContext"], _s0bvtd);  
  $def("_2k065p", "viewof contextRequest", ["flowQueue"], _2k065p);  
  $def("_1apu34c", "contextRequest", ["Generators","viewof contextRequest"], _1apu34c);  
  $def("_ycrb20", "modules", ["contextRequest","moduleMap","runtime"], _ycrb20);  
  $def("_bw2mee", "cells", ["modules","cellMapCompat"], _bw2mee);  
  $def("_i9nlq8", "initial context", [], _i9nlq8);  
  $def("_1e0fm2r", "mutable context", ["Mutable","initial context"], _1e0fm2r);  
  $def("_2em2iq", "context", ["mutable context"], _2em2iq);  
  $def("_1xz52ed", "context_updater", ["unprompted_context","highlight_context","_","mutable context"], _1xz52ed);  
  $def("_175mgyx", "viewof extension_context_previous", ["Inputs"], _175mgyx);  
  $def("_1vjdstn", "extension_context_previous", ["Generators","viewof extension_context_previous"], _1vjdstn);  
  $def("_1r7ri8r", "unprompted_context", ["code"], _1r7ri8r);  
  $def("_1bkxjwh", "highlight_context", ["code"], _1bkxjwh);  
  $def("_4h4a28", null, ["md"], _4h4a28);  
  $def("_jangma", null, ["main"], _jangma);  
  $def("_qpnch3", "code", ["mainVariables","cellMapCompat","main","decompile"], _qpnch3);  
  $def("_9b5m50", "selected_variables", ["mainVariables","excludes"], _9b5m50);  
  $def("_qp2zos", "excludes", ["descendants","lookupVariable","thisModule"], _qp2zos);  
  $def("_1pww3rf", "mainVariables", ["allVariables","main"], _1pww3rf);  
  $def("_1dop2vt", "viewof allVariables", ["variables","runtime"], _1dop2vt);  
  $def("_1b82ds4", "allVariables", ["Generators","viewof allVariables"], _1b82ds4);  
  $def("_2zcs9u", "thisModule", ["allVariables","tag"], _2zcs9u);  
  $def("_1lyh7ka", "tag", [], _1lyh7ka);  
  $def("_20mogr", "viewof history", ["Inputs"], _20mogr);  
  $def("_bmiya2", "history", ["Generators","viewof history"], _bmiya2);  
  $def("_1jcruq5", null, ["md"], _1jcruq5);  
  $def("_1ge8lf4", null, ["md"], _1ge8lf4);  
  $def("_1sy2hvy", "viewof ask", ["flowQueue"], _1sy2hvy);  
  $def("_1yc60bb", "ask", ["Generators","viewof ask"], _1yc60bb);  
  $def("_1e33vho", null, ["ask"], _1e33vho);  
  $def("_1b0cdog", "prompt_messages", ["viewof settings","system_prompt","ask"], _1b0cdog);  
  $def("_1wdzpim", "token_analytics", ["prompt_messages"], _1wdzpim);  
  $def("_nw8wz1", "trimmed_prompt", ["token_analytics","d3","settings"], _nw8wz1);  
  $def("_1unery5", "modelConfig", ["viewof settings","ANTHROPIC_API_KEY","OPENAI_API_KEY"], _1unery5);  
  $def("_srlgog", "openAiResponse", ["trimmed_prompt","modelConfig","viewof settings","OPENAI_API_KEY","api_endpoint"], _srlgog);  
  $def("_1eajip4", "instruction", ["openAiResponse","process","ask"], _1eajip4);  
  $def("_1gmy2dh", "domParser", ["DOMParser"], _1gmy2dh);  
  $def("_1xbed8j", "content", ["process","openAiResponse"], _1xbed8j);  
  $def("_ncz9hn", "process", ["domParser"], _ncz9hn);  
  $def("_6mcpd1", "api_call_response", ["viewof ask","instruction"], _6mcpd1);  
  $def("_19uy0za", null, ["md"], _19uy0za);  
  main.define("runtime", ["module @tomlarkworthy/runtime-sdk", "@variable"], (_, v) => v.import("runtime", _));  
  main.define("variables", ["module @tomlarkworthy/runtime-sdk", "@variable"], (_, v) => v.import("variables", _));  
  main.define("descendants", ["module @tomlarkworthy/runtime-sdk", "@variable"], (_, v) => v.import("descendants", _));  
  main.define("lookupVariable", ["module @tomlarkworthy/runtime-sdk", "@variable"], (_, v) => v.import("lookupVariable", _));  
  main.define("main", ["module @tomlarkworthy/runtime-sdk", "@variable"], (_, v) => v.import("main", _));  
  main.define("decompile", ["module @tomlarkworthy/observablejs-toolchain", "@variable"], (_, v) => v.import("decompile", _));  
  main.define("compile", ["module @tomlarkworthy/observablejs-toolchain", "@variable"], (_, v) => v.import("compile", _));  
  main.define("parser", ["module @tomlarkworthy/observablejs-toolchain", "@variable"], (_, v) => v.import("parser", _));  
  main.define("cellMapCompat", ["module @tomlarkworthy/cell-map", "@variable"], (_, v) => v.import("cellMapCompat", _));  
  main.define("cellsToClipboard", ["module @tomlarkworthy/cells-to-clipboard", "@variable"], (_, v) => v.import("cellsToClipboard", _));  
  main.define("localStorageView", ["module @tomlarkworthy/local-storage-view", "@variable"], (_, v) => v.import("localStorageView", _));  
  main.define("flowQueue", ["module @tomlarkworthy/flow-queue", "@variable"], (_, v) => v.import("flowQueue", _));  
  main.define("inspect", ["module d/1f41fef8b019cf4e@94", "@variable"], (_, v) => v.import("inspect", _));  
  main.define("view", ["module @tomlarkworthy/view", "@variable"], (_, v) => v.import("view", _));  
  main.define("cautious", ["module @tomlarkworthy/view", "@variable"], (_, v) => v.import("cautious", _));  
  main.define("bindOneWay", ["module @tomlarkworthy/view", "@variable"], (_, v) => v.import("bindOneWay", _));  
  main.define("whisperInput", ["module @tomlarkworthy/whisper-input", "@variable"], (_, v) => v.import("whisperInput", _));  
  main.define("highlight", ["module @tomlarkworthy/highlight", "@variable"], (_, v) => v.import("highlight", _));  
  main.define("example_image", ["module @tomlarkworthy/highlight", "@variable"], (_, v) => v.import("example_image", _));  
  $def("_1q3bp8d", "dirty_json", [], _1q3bp8d);  
  main.define("moduleMap", ["module @tomlarkworthy/module-map", "@variable"], (_, v) => v.import("moduleMap", _));  
  main.define("submit_summary", ["module @tomlarkworthy/module-map", "@variable"], (_, v) => v.import("submit_summary", _));
  return main;
}

<div align="center">

<img src="icon.svg" alt="" width="112">

# E-CGA frontend

A web app that helps nurses assess the health of older patients.

`Vue 2` `Vuex` `Vue Router` `Buefy` `Axios`

[Try the demo](https://pengpal.github.io/ecga-frontend/) · [Backend](https://github.com/pengpal/ecga-backend) · [Version 2](https://github.com/pengpal/ecga-v2-frontend)

</div>

<img src="preview.png" alt="The nutrition form in Thai, with three questions answered" width="100%">

It has 13 Thai assessment forms, covering areas such as nutrition, fall risk, memory, mood and sleep. We built it in 2021 as a student project.

> This is a student project and is not meant for real medical use. The patient names in the sample data are made up.

## Quick start

You need Node.js 16 and npm 6. Start the [backend](https://github.com/pengpal/ecga-backend) first, because the app expects it at `http://localhost:3000`.

```sh
git clone https://github.com/pengpal/ecga-frontend.git
cd ecga-frontend
npx npm@6 ci
npm run serve
```

## How it works

All 163 questions live in one JSON file, and each choice carries its own score:

```json
{
  "ques_id": 1,
  "form_name_id": 1,
  "choice": [
    { "ans_id": 1, "ans_value": 0, "ans_title": "ความอยากอาหารลดลงอย่างมาก" },
    { "ans_id": 2, "ans_value": 1, "ans_title": "ความอยากอาหารลดลงปานกลาง" }
  ]
}
```

Answers go into Vuex. Each form then works out its own result, because every assessment has different rules. The nutrition form (MNA) adds up seven answers: 0 to 7 means malnourished, 8 to 11 at risk, and 12 to 14 normal. When the nurse finishes, all the results are sent to the API together.

```
src/
├── views/forms/       form1 to form13, one per assessment
├── views/results/     result pages
├── store/             answers, results and API calls
└── assets/test.json   questions, choices and scores
```

The patient list shows who has been assessed this year and who is due again.

## Known issues

- The API address `http://localhost:3000` is written directly in `src/store/index.js`.

## Team

[@pengpal](https://github.com/pengpal), [@chayanpx](https://github.com/chayanpx), [@Pando5](https://github.com/Pando5), [@fordntp](https://github.com/fordntp)

<br>

<a href="https://github.com/pengpal"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/pengpal/pengpal/main/art/headers/ecga-frontend-dark.svg"><img src="https://raw.githubusercontent.com/pengpal/pengpal/main/art/headers/ecga-frontend-light.svg" alt="Back to pengpal's profile"></picture></a>

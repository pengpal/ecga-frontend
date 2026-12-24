# E-CGA front end

A web app that helps nurses assess the health of older patients. It has 13 Thai assessment forms, covering areas such as nutrition, fall risk, memory, mood and sleep. We built it in 2021 as a student project with Vue 2 and Buefy.

The API is in [ECGA-back-end](https://github.com/pengpal/ECGA-back-end).

> This is a student project and is not meant for real medical use. The patient names in the sample data are made up.

## What it does

- Nurses register, log in and edit their profile.
- They add patients, and the app works out each patient's BMI.
- The app scores each form and shows what the score means.
- Past results stay with the patient, so nurses can open any earlier assessment.

## Run it

I checked that it installs and builds with Node.js 16 and npm 6. Start the back end first, because the app expects it at `http://localhost:3000`.

```sh
git clone https://github.com/pengpal/ECGA-front-end.git
cd ECGA-front-end
npx npm@6 ci
npm run serve
```

## Built with

Vue 2, Vuex, Vue Router, Buefy, Vuelidate and Axios.

## Team

[@pengpal](https://github.com/pengpal), [@cchulalak](https://github.com/cchulalak), [@fordntp](https://github.com/fordntp) and other classmates.

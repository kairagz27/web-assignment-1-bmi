# Assignment 1: BMI Calculator

**Student:** Kairbek Agzam  
**Group:** SE25-13

## Objective

Build a small Node.js and Express web service that receives an HTML form, checks the input on the server, calculates BMI, and returns a result on the web page.

## Run locally

1. Install Node.js 18 or newer. See the [Express installation guide](https://expressjs.com/en/5x/starter/installing/).
2. Open a terminal in the project folder and run:

```bash
npm ci
npm start
```

3. Open <http://localhost:3000>. Stop the server with **Ctrl+C**.

## 1. Create the Node.js project

Initialize the project with `npm init -y` and install Express with `npm install express`. The project includes `package.json` and `package-lock.json` so the dependency can be installed again with `npm ci`.

![Node and npm versions and successful Express installation](screenshots/01-setup.png)

## 2. Start the Express server on port 3000

`server.js` creates the Express application, defines the routes, and starts listening on port 3000. The browser and the command line can both send requests to that address.

![Server listening on port 3000 and responding to GET](screenshots/02-server.png)

## 3. Parse the form data

`app.use(express.urlencoded({ extended: true }))` runs before the routes. It turns the submitted form fields into `req.body.weight` and `req.body.height`.

![Middleware and routes from server.js](screenshots/03-middleware.png)

## 4. Add the routes and validate input

`GET /` returns the HTML form. `POST /calculate-bmi` receives the form fields and calls the function in `bmi.js`. A missing, invalid, zero, or negative value produces HTTP 400 and a clear error message. The server checks the values even when the browser's form validation is bypassed.

![Desktop GET form](screenshots/04-form.png)

![Invalid POST returns a message on the page](screenshots/04-validation.png)

## 5. Calculate BMI and show the result

The formula is **BMI = weight in kg / height in meters²**. A successful POST returns HTTP 200 and HTML showing the number and category.

| BMI | Category |
| --- | --- |
| Below 18.5 | Underweight |
| 18.5 to below 25 | Normal weight |
| 25 to below 30 | Overweight |
| 30 or higher | Obese |

The handout leaves small gaps near 24.9 and 29.9. The checks use 25 and 30 as the start of the next categories so that every BMI has a category. The category uses the unrounded BMI; the page shows two decimal places.

![POST result: 70 kg and 1.75 m gives 22.86, Normal weight](screenshots/05-result.png)

## 6. Style the form and make it responsive

`public/styles.css` styles the form, button, and four color-coded results. The desktop form uses two columns, while the mobile form stacks the fields. Required numeric fields give immediate browser feedback. The result also has a text label, so it does not rely on color alone.

![Responsive calculator with the yellow Overweight result](screenshots/06-mobile.png)

## Summary

The project uses three small JavaScript files: `server.js` handles HTTP, `bmi.js` calculates and categorizes the BMI, and `page.js` returns the HTML. The main lesson is that browser validation helps the user, but the server must still validate every request. The screenshots show the project running locally.

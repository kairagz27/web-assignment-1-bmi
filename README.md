# Assignment 1: BMI Calculator

**Student:** Kairbek Agzam  
**Group:** SE25-13

## Objective

My goal was to build a small web app with Node.js and Express. I built it to read an HTML form, check the input on the server, calculate BMI, and show the result on the page.

## 1. I initialized the Node.js project

I ran `npm init -y` to create the project and `npm install express` to add Express. I included `package.json` and `package-lock.json` so the same dependencies can be installed again with `npm ci`.

![Windows PowerShell showing Node.js, npm, and successful dependency installation](screenshots/01-setup.png)

## 2. I started the Express server on port 3000

I created the Express app in `server.js`, set up the routes, and started the server on port 3000. I put the HTML form in `index.html` and read it once when the server starts. I checked that it responded to requests from the browser and the command line.

![Windows PowerShell showing the server running on port 3000](screenshots/02-server.png)

## 3. I parsed the form data

I added `app.use(express.urlencoded({ extended: true }))` before the routes so I could read the form values from `req.body.weight` and `req.body.height`.

The screenshot shows the same middleware and request fields before I combined the JavaScript files.

![Windows PowerShell showing the form middleware and routes in server.js](screenshots/03-middleware.jpg)

## 4. I added the routes and validated the input

I used `GET /` to show the HTML form and `POST /calculate-bmi` to pass the form values to `calculateBmi` in `server.js`. I made the server return HTTP 400 with a clear message if a value is missing, invalid, zero, or negative. I checked the values on the server even when the browser’s validation was bypassed.

![Desktop GET form](screenshots/04-form.png)

![Invalid POST returns a message on the page](screenshots/04-validation.png)

## 5. I calculated BMI and showed the result

I calculated BMI by dividing the weight in kilograms by the square of the height in meters. I used `renderPage` to replace the `{{result}}` marker in `index.html` with the BMI result or an error message. I returned HTTP 200 for a successful calculation.

| BMI | Category |
| --- | --- |
| Below 18.5 | Underweight |
| 18.5 to below 25 | Normal weight |
| 25 to below 30 | Overweight |
| 30 or higher | Obese |

I used 25 and 30 as the start of the next categories to avoid gaps near 24.9 and 29.9. I used the unrounded BMI to choose the category and showed two decimal places on the page.

![POST result: 70 kg and 1.75 m gives 22.86, Normal weight](screenshots/05-result.png)

## 6. I styled the form and made it responsive

I styled the form, the button, and the four result colors in `public/styles.css`. I used two columns on desktop and stacked the fields on mobile. I made the number fields required and added a text label so the result doesn’t depend on color alone.

![Responsive calculator with the yellow Overweight result](screenshots/06-mobile.png)

## Summary

I kept the routes, input checks, BMI calculation, and response logic in `server.js`. I kept the form in `index.html` and the styles in `public/styles.css`. I learned that checking the input in the browser helps the user, but I still need to check every request on the server. I included screenshots to show how the app works.

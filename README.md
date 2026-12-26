# car-rental

The website of a small car rental: pick your dates, see only the cars that are free on them with the full price, book one. Next.js 15, React 19 and Tailwind, on top of [car-rental-backend](https://github.com/Pawan459/car-rental-backend).

<picture>
  <source media="(max-width: 800px)" srcset="docs/list-phone.jpg">
  <img alt="The list for 10 to 14 July: five cars, each with its price for the five days and for one day, and a Book Now button. The Jaguar costs 602.70 dollars." src="docs/list.jpg" width="100%">
</picture>

The running app. Only one Jaguar is in stock. Once it is booked, it is gone from this list for these dates.

<details>
<summary>The booking form</summary>

<img alt="The booking form: personal details, driving licence, and beside them the Jaguar, the dates, five days and the total of 602.70 dollars." src="docs/booking.jpg" width="100%">

</details>

## Why it is built so

| Decision | Reason |
| --- | --- |
| The dates live in the address (`?start=…&end=…`) | A list can be shared, reloaded and reached with the back button |
| The page never calculates a price | It shows what the server sent, and the server calculates again when it books. A changed request cannot make a car cheaper |
| Every call goes through one [ApiService](src/services/APiService.ts) | One place knows the address, the token and how errors read |
| Forms are checked with [zod](https://zod.dev) before they are sent | The licence has to be valid for the whole trip, and the form says so before the server has to |

## Run it

Start the [backend](https://github.com/Pawan459/car-rental-backend) first. It listens on port 8000.

```bash
cp env.example.local .env.local
pnpm install
pnpm dev        # http://localhost:3000
```

Sign in with the test user of the backend's sample data, or register.

**Known limit:** the sign-in token lies in `localStorage`. For a real shop it belongs in an HTTP-only cookie.

Written by [Pawan Yadav](https://github.com/Pawan459).

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

const EMAIL = "nikhil1349.be23@chitkarauniversity.edu.in";

app.get("/health", (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

app.post("/bfhl", async (req, res) => {
  try {

    const body = req.body;

    if (!body || typeof body !== "object") {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL
      });
    }

    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL
      });
    }

    const key = keys[0];

    if (key === "fibonacci") {

      const n = body.fibonacci;

      if (!Number.isInteger(n) || n < 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      let a = 0, b = 1;
      const result = [];

      for (let i = 0; i < n; i++) {
        result.push(a);
        [a, b] = [b, a + b];
      }

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result
      });
    }

    if (key === "prime") {

      const arr = body.prime;

      if (!Array.isArray(arr)) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      const isPrime = (num) => {
        if (!Number.isInteger(num) || num < 2) return false;
        for (let i = 2; i * i <= num; i++) {
          if (num % i === 0) return false;
        }
        return true;
      };

      const primes = arr.filter(isPrime);

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: primes
      });
    }

    if (key === "hcf") {

      const arr = body.hcf;

      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);

      let ans = arr[0];

      for (let i = 1; i < arr.length; i++) {
        ans = gcd(ans, arr[i]);
      }

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: ans
      });
    }

    if (key === "lcm") {

      const arr = body.lcm;

      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL
        });
      }

      const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
      const lcm2 = (a, b) => Math.abs(a * b) / gcd(a, b);

      let ans = arr[0];

      for (let i = 1; i < arr.length; i++) {
        ans = lcm2(ans, arr[i]);
      }

      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: ans
      });
    }

  if (key === "AI") {

  const question = body.AI;

  if (typeof question !== "string" || question.trim() === "") {
    return res.status(400).json({
      is_success: false,
      official_email: EMAIL
    });
  }

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;

  const response = await axios.post(url, {
    contents: [
      {
        parts: [
          {
            text: `give answer in one word${question}`
          }
        ]
      }
    ]
  });

  const text =
    response.data.candidates?.[0]?.content?.parts?.[0]?.text || "NA";

  return res.status(200).json({
    is_success: true,
    official_email: EMAIL,
    data: text.trim().split(/\s+/)[0]
  });
}


  } catch (err) {

    console.log(err.response?.data || err.message);

    return res.status(500).json({
      is_success: false,
      official_email: EMAIL
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on", PORT);
});

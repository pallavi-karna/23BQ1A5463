const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyM2JxMWE1NDYzQHZ2aXQubmV0IiwiZXhwIjoxNzgwNjM1MjE1LCJpYXQiOjE3ODA2MzQzMTUsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJhYmE0YTEyZC01ZmFjLTQ5M2MtYTY2MS05YTcwYTY3MmI0ZTIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJwYWxsYXZpX2thcm5hIiwic3ViIjoiNjhiY2VmNWMtMjA4Mi00MzM3LWExYTYtZjEyNTg2MWYzOWQ0In0sImVtYWlsIjoiMjNicTFhNTQ2M0B2dml0Lm5ldCIsIm5hbWUiOiJwYWxsYXZpX2thcm5hIiwicm9sbE5vIjoiMjNicTFhNTQ2MyIsImFjY2Vzc0NvZGUiOiJRUWRFWXkiLCJjbGllbnRJRCI6IjY4YmNlZjVjLTIwODItNDMzNy1hMWE2LWYxMjU4NjFmMzlkNCIsImNsaWVudFNlY3JldCI6InRnVFdZQXBFcE5FcHZoR3IifQ.OO0Hxwy3T88FHagzp2jcPDyG73TI2O-YbROFrvUj6h4";

async function Log(stack, level, pkg, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Log created:", response.data);
  } catch (error) {
    console.error(
      "Logging failed:",
      error.response?.data || error.message
    );
  }
}

module.exports = { Log };
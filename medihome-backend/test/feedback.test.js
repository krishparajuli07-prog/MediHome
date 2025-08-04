const request = require("supertest");
const app = require("../app");

describe("Feedback Routes", () => {
  it("POST /api/feedback - submit feedback", async () => {
    const res = await request(app)
      .post("/api/feedback")
      .send({
        name: "Test User",
        email: "feedback@mail.com",
        message: "Great service!"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("message");
  });
});

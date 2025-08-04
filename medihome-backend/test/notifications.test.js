const request = require("supertest");
const app = require("../app");

describe("Notification Routes", () => {
  let token;

  beforeAll(async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "test@mail.com",
      password: "test123"
    });
    token = res.body.token;
  });

  it("GET /api/notifications - list notifications", async () => {
    const res = await request(app)
      .get("/api/notifications")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

const request = require("supertest");
const app = require("../app");

describe("Auth Routes", () => {
  let token;

  const testUser = {
    name: "Test User",
    email: `testuser_${Date.now()}@mail.com`,
    password: "test123"
  };

  it("POST /api/auth/register - should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send(testUser);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("token");
  });

  it("POST /api/auth/login - should log in the admin user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({
        email: "admin@medihome.com",
        password: "admin123"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
    token = res.body.token;
  });
});

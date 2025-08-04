const request = require("supertest");
const app = require("../app");

describe("MediHome API Basic Test", () => {
  it("GET / should return welcome message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("MediHome API Running");
  });
});

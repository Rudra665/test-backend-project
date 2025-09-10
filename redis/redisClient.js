import redis from "redis";
import dotenv from "dotenv";

dotenv.config();
const url = process.env.REDIS_URL;
const redisClient = redis.createClient({
  url: url,
});
redisClient.on("Error", (err) => {
  console.error("Error connecting to redis", err);
});

redisClient.connect();
console.log("redis connection successfull");

export default redisClient;

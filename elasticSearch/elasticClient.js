import { Client } from "@elastic/elasticsearch";
import dotenv from "dotenv";

dotenv.config();
const elasticUrl = process.env.ELASTIC_SEARCH_URL;
const apiKey = process.env.ELASTIC_SEARCH_AUTH_KEY;
const elasticClient = new Client({
  node: elasticUrl,
  auth: {
    apiKey: apiKey,
  },
});
export default elasticClient;

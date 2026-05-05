import * as http from "http";

import {
  getListEpisodes,
  getFilterEpisodes,
} from "./controllers/podscasts-controller";

import { Routes } from "./routes/routes";
import { HttpMethod } from "./utils/http-methods";

export const app = async (
  request: http.IncomingMessage,
  response: http.ServerResponse
) => {
  const baseUrl = request.url?.split("?")[0];

  if (request.method === HttpMethod.GET && baseUrl === Routes.LIST) {
    await getListEpisodes(request, response);
    return;
  }

  if (request.method === HttpMethod.GET && baseUrl === Routes.EPISODE) {
  await getFilterEpisodes(request, response);
  return;
}


  response.writeHead(404, { "Content-Type": "text/plain" });
  response.end("Rota não encontrada");
};
import { Configuration, V1Api } from "@goperigon/perigon-ts";
import { typedFetch } from "./typed-fetch";
const BASE_URL = "https://api.perigon.io/v1";
export class Perigon extends V1Api {
    constructor(apiKey) {
        super(new Configuration({ apiKey }));
        this.apiKey = apiKey;
    }
    async introspection() {
        return await typedFetch(`${BASE_URL}/auth/introspect`, {
            headers: {
                Authorization: `Bearer ${this.apiKey}`,
            },
        });
    }
    async searchStoriesHistory(params) {
        const searchParams = new URLSearchParams();
        if (params.clusterId) {
            for (const id of params.clusterId) {
                searchParams.append("clusterId", id);
            }
        }
        if (params.from)
            searchParams.set("from", params.from.toISOString());
        if (params.to)
            searchParams.set("to", params.to.toISOString());
        if (params.sortBy)
            searchParams.set("sortBy", params.sortBy);
        if (params.page !== undefined)
            searchParams.set("page", String(params.page));
        if (params.size !== undefined)
            searchParams.set("size", String(params.size));
        if (params.changelogExists !== undefined)
            searchParams.set("changelogExists", String(params.changelogExists));
        return await typedFetch(`${BASE_URL}/stories/history?${searchParams.toString()}`, {
            headers: {
                Authorization: `Bearer ${this.apiKey}`,
            },
        });
    }
}

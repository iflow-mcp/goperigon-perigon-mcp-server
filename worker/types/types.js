/**
 * Type definitions
 */
/**
 * Custom error class for typed fetch
 */
export class HttpError extends Error {
    constructor(statusCode, responseBody, message) {
        super(message || `Request failed with status: ${statusCode}`);
        this.statusCode = statusCode;
        this.responseBody = responseBody;
        this.name = "HttpError";
        // This is needed for proper instanceof checks in TypeScript
        Object.setPrototypeOf(this, HttpError.prototype);
    }
}
export var Scopes;
(function (Scopes) {
    Scopes["ANY"] = "ANY";
    Scopes["VECTOR_SEARCH_NEWS"] = "VECTOR_SEARCH_NEWS";
    Scopes["JOURNALISTS"] = "JOURNALISTS";
    Scopes["PEOPLE"] = "PEOPLE";
    Scopes["HISTORICAL_NEWS"] = "HISTORICAL_NEWS";
    Scopes["TOPICS"] = "TOPICS";
    Scopes["ENTITIES"] = "ENTITIES";
    Scopes["SENTIMENTS"] = "SENTIMENTS";
    Scopes["COMPANIES"] = "COMPANIES";
    Scopes["REAL_TIME_NEWS"] = "REAL_TIME_NEWS";
    Scopes["LABELS"] = "LABELS";
    Scopes["LOCATIONS"] = "LOCATIONS";
    Scopes["REPRINTS"] = "REPRINTS";
    Scopes["SOURCES"] = "SOURCES";
    Scopes["CATEGORIES"] = "CATEGORIES";
    Scopes["PAYWALL"] = "PAYWALL";
    Scopes["CLUSTERS"] = "CLUSTERS";
    Scopes["KEYWORDS"] = "KEYWORDS";
    Scopes["WIKIPEDIA"] = "WIKIPEDIA";
    Scopes["VECTOR_SEARCH_WIKIPEDIA"] = "VECTOR_SEARCH_WIKIPEDIA";
    Scopes["SEARCH_SUMMARY"] = "SEARCH_SUMMARY";
})(Scopes || (Scopes = {}));

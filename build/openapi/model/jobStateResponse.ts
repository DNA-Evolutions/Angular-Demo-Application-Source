/**
 * DNA Evolutions - JOpt.TourOptimizer
 * # JOpt.TourOptimizer REST API  ![DNA Evolutions Logo](https://www.dna-evolutions.com/images/dna_logo.png)  JOpt.TourOptimizer is DNA Evolutions\' route optimization and scheduling engine for transportation, field service, and resource planning scenarios.  This API is a **reactive Spring WebFlux REST service** with an **OpenAPI 3** contract, designed for integration into third-party systems and for generating typed client SDKs directly from the schema.  ---  ## Endpoint groups  ### Job endpoints (`job`)  The primary integration model for all deployments with a connected database.  Submit an optimization job with `POST /api/v1/jobs` and receive an HTTP 202 response containing a unique `jobId`. Use that jobId to poll for status, progress, warnings, errors, and the final result at any time — no open connection required.  | Endpoint | Description | Availability | |---|---|---| | `POST /api/v1/jobs` | Submit an async optimization job | All deployments | | `GET /api/v1/jobs/{jobId}/status` | Poll job status | All deployments | | `GET /api/v1/jobs/{jobId}/result` | Retrieve full optimization result | All deployments | | `GET /api/v1/jobs/{jobId}/solution` | Retrieve solution payload only | All deployments | | `GET /api/v1/jobs/{jobId}/progress` | Retrieve progress snapshots | All deployments | | `GET /api/v1/jobs/{jobId}/warnings` | Retrieve warning messages | All deployments | | `GET /api/v1/jobs/{jobId}/errors` | Retrieve error messages | All deployments | | `GET /api/v1/jobs/{jobId}/export` | Download result as ZIP archive | All deployments | | `POST /api/v1/jobs/{jobId}/stop` | Send graceful stop signal to a running job | All deployments | | `DELETE /api/v1/jobs/{jobId}` | Delete all persisted data for a job | All deployments | | `POST /api/v1/jobs/search` | Search jobs by metadata criteria | On-premise (free-search enabled) | | `POST /api/v1/jobs/import` | Import a pre-computed result directly | On-premise (import enabled) |  All job endpoints require the `X-Tenant-Id` header, injected by the API gateway. The `jobId` returned at submission is the only token needed for all subsequent reads.  ### Synchronous run endpoints (`optimization`)  Available on on-premise installations with synchronous mode enabled. The client holds the HTTP connection open and receives the result directly in the response body.  The run does not depend on that connection. When the client goes away (or its wait ends with a 504), the run goes on, and `GET /api/v1/runs/{runId}/result` (or `/solution`) with the same runId returns its result later, also after the run has finished. The result is kept in this server\'s memory only (not in the database, lost on a restart) until one result request receives it, at most for the server\'s synchronous run time limit after the run ended (with a result or an error); after that the runId is unknown (404).  | Endpoint | Description | |---|---| | `POST /api/v1/runs` | Start a run, return runId immediately (HTTP 202) | | `GET /api/v1/runs/{runId}/result` | Block until run completes, return full result | | `GET /api/v1/runs/{runId}/solution` | Block until run completes, return solution only | | `DELETE /api/v1/runs/{runId}` | Stop the run gracefully | | `GET /api/v1/runs/{runId}/started` | One-shot signal when the run has started |  ### Event stream endpoints (`stream`)  Server-Sent Event streams for monitoring a running synchronous optimization in near real time. Subscribe to one or more streams while a `POST /api/v1/runs` call is in progress.  | Endpoint | Event type | |---|---| | `GET /api/v1/runs/{runId}/stream/progress` | Progress percentage and timing | | `GET /api/v1/runs/{runId}/stream/status` | Lifecycle status transitions | | `GET /api/v1/runs/{runId}/stream/warnings` | Non-fatal solver warnings | | `GET /api/v1/runs/{runId}/stream/errors` | Solver error events |  ### Health endpoint (`health`)  | Endpoint | Description | |---|---| | `GET /api/v1/health` | Service liveness and readiness |  ---  ## Deployment modes and feature flags  Endpoints that require specific conditions are activated via Spring `@Conditional` annotations and application properties. Endpoints not active in a given deployment are absent from the service entirely and do not appear in the runtime spec.  | Condition | Property / annotation | Effect | |---|---|---| | Database connected | `DatabaseEnabledCondition` | Activates all `job` endpoints | | Sync mode | `SynchControllersEnabledCondition` | Activates `optimization` and `stream` endpoints | | SAP TM | `SapControllersEnabledCondition` | Activates SAP TM integration and mock endpoints | | Free search | `DatabaseFreeSearchEnabledCondition` | Activates `POST /api/v1/jobs/search` | | Import | `DatabaseJobImportEnabledCondition` | Activates `POST /api/v1/jobs/import` |  ---  ## Tenant isolation  Every job endpoint is scoped by `X-Tenant-Id`, injected by the API gateway. Persisted documents are tagged with both `jobId` and `tenantId`. A request with a valid `jobId` but a mismatched `tenantId` returns no data. The `jobId` is a UUID v4 (122 bits of randomness) and is not a security credential — security is enforced by the verified `tenantId` from the gateway header.  ---  ## Encryption at rest  Results can be stored encrypted in two modes:  - **CLIENT mode**: key derived from a caller-provided passphrase via PBKDF2. Pass the same secret in `X-Encryption-Secret` when reading back. - **KMS mode**: server-generated data encryption key (DEK) wrapped by an external key management service (Azure Key Vault, AWS KMS). Decryption is transparent to the caller.  The `encrypted` and `sec` fields in `DatabaseInfoSearchResult` indicate which mode was used for each stored result.  ---  ## Client generation  The OpenAPI schema can be used to generate typed clients for any language. The `operationId` values follow `{verb}{Resource}` lowerCamelCase convention (`createJob`, `getJobResult`, `listJobs`, etc.) for predictable generated method names. 
 *
 * The version of the OpenAPI document: unknown
 * Contact: info@dna-evolutions.com
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */


/**
 * The state of a job: QUEUED while it waits in the queue, RUNNING while it runs, then SUCCESS (with its result; stopReason tells whether and why it was stopped), ERROR (message; also a job that could not start), INTERRUPTED (the TourOptimizer instance that ran it stopped while it ran, a restart included, after the job had already waited in the queue again once for such a stop) or CANCELLED (cancelled while it waited in the queue, so it never ran; or stopped while the instance that ran it was lost or stopping, before the run could end, so it did not start over and has no result). A RUNNING job whose instance stops goes back to QUEUED once and starts over from its input; an instance that stops in an orderly way hands its jobs back to QUEUED without using that one retry, except a job that was stopped: its run ends with its best result. An INTERRUPTED job can still become SUCCESS or ERROR: if its instance was only paused or cut off and comes back and finishes the run, that end replaces INTERRUPTED. Instants are ISO 8601 strings, null when not set.
 */
export interface JobStateResponse { 
    /**
     * The job id.
     */
    jobId: string;
    /**
     * QUEUED, RUNNING, SUCCESS, ERROR, INTERRUPTED or CANCELLED. A QUEUED job starts by itself when a run place is free (it then becomes RUNNING) or can be cancelled (POST /api/v1/jobs/{jobId}/cancel, then CANCELLED). A RUNNING job can become QUEUED again when the instance that runs it stops (it then starts over from its input), or CANCELLED when it was stopped but its run could not end before that instance was lost or stopped. INTERRUPTED can still change to SUCCESS or ERROR if the job\'s instance comes back and finishes the run.
     */
    state: JobStateResponse.StateEnum;
    /**
     * NONE (finished on its own), USER_STOP, MAX_RUN_TIME (the job\'s own timeOut), RUN_TIME_MAX (the account\'s limit), SYNC_RUN_TIME_MAX, QUEUE_WAIT_EXCEEDED (CANCELLED by the server because the job waited in the queue longer than it allows; it never ran) or TENANT_SUSPENDED (CANCELLED by the server while the job was queued, before it started or after it went back to the queue, because the account\'s subscription ended). NONE unless SUCCESS, QUEUE_WAIT_EXCEEDED or TENANT_SUSPENDED.
     */
    stopReason: JobStateResponse.StopReasonEnum;
    /**
     * The stop reason in words: finished, stopped by user, stopped at its max run time, stopped at the account\'s run time limit, stopped at the synchronous run time limit, cancelled after waiting in the queue too long, cancelled because the subscription ended.
     */
    stopReasonText: string;
    /**
     * When the job was submitted and queued (ISO 8601).
     */
    submittedAt?: string;
    /**
     * When the run started; the max run time counts from here, not from the submit (ISO 8601, null while the job waits in the queue and for a job that never ran).
     */
    startedAt?: string;
    /**
     * When the run ended, was marked INTERRUPTED or was cancelled (ISO 8601, null while the job waits or runs); a later real end replaces the time of the mark.
     */
    endedAt?: string;
    /**
     * Until when the job\'s data is kept: endedAt plus keep (ISO 8601; null while the job waits or runs and for an unlimited keep time).
     */
    keepUntil?: string;
    /**
     * The applied max run time: an ISO 8601 duration or UNLIMITED.
     */
    maxRunTime?: string;
    /**
     * The applied keep time, counted from the end of the run (for a cancelled job from the cancel): an ISO 8601 duration or UNLIMITED.
     */
    keep?: string;
    /**
     * The error text of an ERROR or INTERRUPTED job, why a CANCELLED job was cancelled or stopped, else null.
     */
    message?: string;
    /**
     * The revision of the job\'s terminal state: 0 while the job waits or runs, 1 once it ended, 2 when the instance of an INTERRUPTED job came back and its end replaced INTERRUPTED. The webhook of each terminal state carries the same revision (and the eventId <jobId>-<revision>); of two webhooks of one job the higher revision is the current state.
     */
    revision: number;
}
export namespace JobStateResponse {
    export type StateEnum = 'QUEUED' | 'RUNNING' | 'SUCCESS' | 'ERROR' | 'INTERRUPTED' | 'CANCELLED';
    export const StateEnum = {
        Queued: 'QUEUED' as StateEnum,
        Running: 'RUNNING' as StateEnum,
        Success: 'SUCCESS' as StateEnum,
        Error: 'ERROR' as StateEnum,
        Interrupted: 'INTERRUPTED' as StateEnum,
        Cancelled: 'CANCELLED' as StateEnum
    };
    export type StopReasonEnum = 'NONE' | 'USER_STOP' | 'MAX_RUN_TIME' | 'RUN_TIME_MAX' | 'SYNC_RUN_TIME_MAX' | 'QUEUE_WAIT_EXCEEDED' | 'TENANT_SUSPENDED';
    export const StopReasonEnum = {
        None: 'NONE' as StopReasonEnum,
        UserStop: 'USER_STOP' as StopReasonEnum,
        MaxRunTime: 'MAX_RUN_TIME' as StopReasonEnum,
        RunTimeMax: 'RUN_TIME_MAX' as StopReasonEnum,
        SyncRunTimeMax: 'SYNC_RUN_TIME_MAX' as StopReasonEnum,
        QueueWaitExceeded: 'QUEUE_WAIT_EXCEEDED' as StopReasonEnum,
        TenantSuspended: 'TENANT_SUSPENDED' as StopReasonEnum
    };
}



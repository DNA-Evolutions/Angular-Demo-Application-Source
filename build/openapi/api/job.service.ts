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
/* tslint:disable:no-unused-variable member-ordering */

import { Inject, Injectable, Optional }                      from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams,
         HttpResponse, HttpEvent, HttpParameterCodec }       from '@angular/common/http';
import { CustomHttpParameterCodec }                          from '../encoder';
import { Observable }                                        from 'rxjs';

import { DatabaseInfoSearch } from '../model/models';
import { DatabaseInfoSearchResult } from '../model/models';
import { ErrorResponse } from '../model/models';
import { JOptOptimizationError } from '../model/models';
import { JOptOptimizationProgress } from '../model/models';
import { JOptOptimizationStatus } from '../model/models';
import { JOptOptimizationWarning } from '../model/models';
import { JobAcceptedRequestResultResponse } from '../model/models';
import { JobAcceptedResponse } from '../model/models';
import { JobStateResponse } from '../model/models';
import { JobStateSearch } from '../model/models';
import { JobStateSearchResult } from '../model/models';
import { OptimizationJobWithGeoProviderRequest } from '../model/models';
import { RequestedOptimizationResultResponse } from '../model/models';
import { RestOptimization } from '../model/models';
import { Solution } from '../model/models';
import { StatusInfoSearchResult } from '../model/models';

import { BASE_PATH, COLLECTION_FORMATS }                     from '../variables';
import { Configuration }                                     from '../configuration';



@Injectable({
  providedIn: 'root'
})
export class JobService {

    protected basePath = 'http://localhost';
    public defaultHeaders = new HttpHeaders();
    public configuration = new Configuration();
    public encoder: HttpParameterCodec;

    constructor(protected httpClient: HttpClient, @Optional()@Inject(BASE_PATH) basePath: string, @Optional() configuration: Configuration) {
        if (configuration) {
            this.configuration = configuration;
        }
        if (typeof this.configuration.basePath !== 'string') {
            if (typeof basePath !== 'string') {
                basePath = this.basePath;
            }
            this.configuration.basePath = basePath;
        }
        this.encoder = this.configuration.encoder || new CustomHttpParameterCodec();
    }


    private addToHttpParams(httpParams: HttpParams, value: any, key?: string): HttpParams {
        if (typeof value === "object" && value instanceof Date === false) {
            httpParams = this.addToHttpParamsRecursive(httpParams, value);
        } else {
            httpParams = this.addToHttpParamsRecursive(httpParams, value, key);
        }
        return httpParams;
    }

    private addToHttpParamsRecursive(httpParams: HttpParams, value?: any, key?: string): HttpParams {
        if (value == null) {
            return httpParams;
        }

        if (typeof value === "object") {
            if (Array.isArray(value)) {
                (value as any[]).forEach( elem => httpParams = this.addToHttpParamsRecursive(httpParams, elem, key));
            } else if (value instanceof Date) {
                if (key != null) {
                    httpParams = httpParams.append(key,
                        (value as Date).toISOString().substr(0, 10));
                } else {
                   throw Error("key may not be null if value is Date");
                }
            } else {
                Object.keys(value).forEach( k => httpParams = this.addToHttpParamsRecursive(
                    httpParams, value[k], key != null ? `${key}.${k}` : k));
            }
        } else if (key != null) {
            httpParams = httpParams.append(key, value);
        } else {
            throw Error("key may not be null if value is not object or array");
        }
        return httpParams;
    }

    /**
     * Cancel a job that waits in the queue.
     * Cancels the job identified by jobId while it waits in the queue (state QUEUED), from any TourOptimizer instance: it becomes CANCELLED and never runs; its data is kept for the job\&#39;s keep time, counted from the cancel. Returns 200 with the job\&#39;s state. A job that already runs is not cancelled (409 JOB_NOT_QUEUED): stop it with POST /api/v1/jobs/{jobId}/stop, which keeps its best result; nor is a job that has ended (409). Returns 404 for an unknown job or another tenant\&#39;s. In auth mode returns 403 when optimization is not enabled for the tenant.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public cancelJob(jobId: string, xTenantId: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<JobStateResponse>;
    public cancelJob(jobId: string, xTenantId: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<JobStateResponse>>;
    public cancelJob(jobId: string, xTenantId: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<JobStateResponse>>;
    public cancelJob(jobId: string, xTenantId: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling cancelJob.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling cancelJob.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<JobStateResponse>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/cancel`,
            null,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Submit an optimization job.
     * Accepts a RestOptimization payload and queues it: the job is stored with the state QUEUED and starts by itself when a run place is free (tenants take turns, oldest job first within a tenant; in auth mode at most the account\&#39;s maxConcurrentRuns run at a time and at most its queued-job limit wait). Returns HTTP 202 with a JobAcceptedResponse containing a unique jobId (status ACCEPTED). Use the jobId with X-Tenant-Id to poll GET /api/v1/jobs/{jobId}/state (QUEUED, then RUNNING, then the end) and the job read endpoints for status, progress, warnings, errors, and the final result. A queued job can be cancelled with POST /api/v1/jobs/{jobId}/cancel. The max run time counts from the start of the run, not from the submit. Persistence is scoped to the tenant identified by the X-Tenant-Id header. An optional Idempotency-Key header makes the submit safe to retry: retry a lost 202 with the same key and the same body to get the same jobId (Idempotent-Replayed: true) instead of a second job.
     * @param xTenantId Tenant identifier injected by the API gateway. Scopes all persisted data to this tenant.
     * @param restOptimization 
     * @param idempotencyKey Optional. Makes the submit safe to retry: retry a lost 202 with the same key and the same body. 1 to 64 characters: letters, digits and . _ : -. While the tenant\&#39;s job that holds the key exists (its keep time), a submit with the same key and the same body gets that job\&#39;s 202 again with Idempotent-Replayed: true, without a second job, a queued place, a quota token or a matrix call; the same key with another body is a 422 IDEMPOTENCY_KEY_REUSED. A malformed key, or the header sent more than once, is a 400 IDEMPOTENCY_KEY_INVALID.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public createJob(xTenantId: string, restOptimization: RestOptimization, idempotencyKey?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<JobAcceptedResponse>;
    public createJob(xTenantId: string, restOptimization: RestOptimization, idempotencyKey?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<JobAcceptedResponse>>;
    public createJob(xTenantId: string, restOptimization: RestOptimization, idempotencyKey?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<JobAcceptedResponse>>;
    public createJob(xTenantId: string, restOptimization: RestOptimization, idempotencyKey?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling createJob.');
        }
        if (restOptimization === null || restOptimization === undefined) {
            throw new Error('Required parameter restOptimization was null or undefined when calling createJob.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }
        if (idempotencyKey !== undefined && idempotencyKey !== null) {
            headers = headers.set('Idempotency-Key', String(idempotencyKey));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        // to determine the Content-Type header
        const consumes: string[] = [
            'application/json'
        ];
        const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
        if (httpContentTypeSelected !== undefined) {
            headers = headers.set('Content-Type', httpContentTypeSelected);
        }

        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<JobAcceptedResponse>(`${this.configuration.basePath}/api/v1/jobs`,
            restOptimization,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Submit an optimization job in GeoProvider mode.
     * Accepts an OptimizationJobWithGeoProviderRequest wrapping a RestOptimization plus REQUIRED geoConnectionSettings. The controller fetches a matrix from GeoCoderRouter, materializes the usable cells as ElementConnections (with tuple-level precedence: user-supplied edges are never overridden), appends them to the user list, and queues the job like POST /api/v1/jobs (the matrix is fetched now, at the submit; the job starts by itself when a run place is free and can be cancelled while it waits). Returns HTTP 202 with a JobAcceptedResponse whose matrixSummary is populated. proximityDistanceMeters (optional) triggers a proximity-derived auto-blacklist: distinct locationIds within that haversine distance of each other are not fetched from the provider; the engine backup connector supplies their distance at runtime. An optional Idempotency-Key header makes the submit safe to retry: retry a lost 202 with the same key and the same body to get the same jobId (Idempotent-Replayed: true) instead of a second job.
     * @param xTenantId Tenant identifier injected by the API gateway. Scopes all persisted data to this tenant.
     * @param optimizationJobWithGeoProviderRequest 
     * @param gEOAPIKEY Optional provider API key for this call. Honored only when authentication is off: forwarded to GeoCoderRouter together with the provider. Ignored when authentication is on (the tenant\&#39;s own key, else the server\&#39;s default key for the capability, is used). Never stored or logged.
     * @param idempotencyKey Optional. Makes the submit safe to retry: retry a lost 202 with the same key and the same body. 1 to 64 characters: letters, digits and . _ : -. While the tenant\&#39;s job that holds the key exists (its keep time), a submit with the same key and the same body gets that job\&#39;s 202 again with Idempotent-Replayed: true, without a second job, a queued place, a quota token or a matrix call; the same key with another body is a 422 IDEMPOTENCY_KEY_REUSED. A malformed key, or the header sent more than once, is a 400 IDEMPOTENCY_KEY_INVALID.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public createJobWithGeoProvider(xTenantId: string, optimizationJobWithGeoProviderRequest: OptimizationJobWithGeoProviderRequest, gEOAPIKEY?: string, idempotencyKey?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<JobAcceptedResponse>;
    public createJobWithGeoProvider(xTenantId: string, optimizationJobWithGeoProviderRequest: OptimizationJobWithGeoProviderRequest, gEOAPIKEY?: string, idempotencyKey?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<JobAcceptedResponse>>;
    public createJobWithGeoProvider(xTenantId: string, optimizationJobWithGeoProviderRequest: OptimizationJobWithGeoProviderRequest, gEOAPIKEY?: string, idempotencyKey?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<JobAcceptedResponse>>;
    public createJobWithGeoProvider(xTenantId: string, optimizationJobWithGeoProviderRequest: OptimizationJobWithGeoProviderRequest, gEOAPIKEY?: string, idempotencyKey?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling createJobWithGeoProvider.');
        }
        if (optimizationJobWithGeoProviderRequest === null || optimizationJobWithGeoProviderRequest === undefined) {
            throw new Error('Required parameter optimizationJobWithGeoProviderRequest was null or undefined when calling createJobWithGeoProvider.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }
        if (gEOAPIKEY !== undefined && gEOAPIKEY !== null) {
            headers = headers.set('GEO-API-KEY', String(gEOAPIKEY));
        }
        if (idempotencyKey !== undefined && idempotencyKey !== null) {
            headers = headers.set('Idempotency-Key', String(idempotencyKey));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        // to determine the Content-Type header
        const consumes: string[] = [
            'application/json'
        ];
        const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
        if (httpContentTypeSelected !== undefined) {
            headers = headers.set('Content-Type', httpContentTypeSelected);
        }

        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<JobAcceptedResponse>(`${this.configuration.basePath}/api/v1/jobs/withGeoProvider`,
            optimizationJobWithGeoProviderRequest,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Delete all persisted data for a job.
     * Permanently removes the optimization result and all associated stream documents (progress, status, warnings, errors) for the given jobId from the database. Does not stop a running optimization; call POST /api/v1/jobs/{jobId}/stop first and wait for the job to terminate before deleting. Idempotent: returns 200 even if no data exists for this jobId. In auth mode returns 403 (and deletes nothing) when optimization is not enabled for the tenant.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public deleteJob(jobId: string, xTenantId: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<boolean>;
    public deleteJob(jobId: string, xTenantId: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<boolean>>;
    public deleteJob(jobId: string, xTenantId: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<boolean>>;
    public deleteJob(jobId: string, xTenantId: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling deleteJob.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling deleteJob.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.delete<boolean>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}`,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Download the optimization result as a ZIP archive.
     * Returns a ZIP archive of the persisted optimization result for the given job. If the result was stored with client-side encryption, provide the original passphrase via X-Encryption-Secret and the archive will be decrypted before streaming. For KMS-encrypted or unencrypted results the header can be omitted; decryption is handled transparently by the server. The archive holds the result as stored: the license, the webhook signing secret and the encryption secret are stripped before storage. The Content-Disposition header carries the suggested filename.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param xEncryptionSecret Client decryption secret. Required only for CLIENT-mode encrypted results. Omit for KMS or unencrypted.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public exportJob(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/octet-stream' | 'application/json'}): Observable<Blob>;
    public exportJob(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/octet-stream' | 'application/json'}): Observable<HttpResponse<Blob>>;
    public exportJob(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/octet-stream' | 'application/json'}): Observable<HttpEvent<Blob>>;
    public exportJob(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/octet-stream' | 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling exportJob.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling exportJob.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }
        if (xEncryptionSecret !== undefined && xEncryptionSecret !== null) {
            headers = headers.set('X-Encryption-Secret', String(xEncryptionSecret));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/octet-stream',
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        return this.httpClient.get(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/export`,
            {
                params: queryParameters,
                responseType: "blob",
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve error messages for a job.
     * Returns persisted error messages for the given job. Errors are only persisted if saveError was enabled in the MongoOptimizationPersistenceSetting. A run failure entry carries the HTTP status as code and a designed message, never an exception class or text.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param limit Maximum number of errors to return.
     * @param sortDirection Sort direction by event time: DESC (newest first) or ASC. Defaults to DESC.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getJobErrors(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Array<JOptOptimizationError>>;
    public getJobErrors(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Array<JOptOptimizationError>>>;
    public getJobErrors(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Array<JOptOptimizationError>>>;
    public getJobErrors(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getJobErrors.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getJobErrors.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (limit !== undefined && limit !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>limit, 'limit');
        }
        if (sortDirection !== undefined && sortDirection !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>sortDirection, 'sortDirection');
        }
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<Array<JOptOptimizationError>>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/errors`,
            {
                params: queryParameters,
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve progress snapshots for a job.
     * Returns persisted progress snapshots for the given job. Progress events are only persisted if saveProgress was enabled in the MongoOptimizationPersistenceSetting.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param limit Maximum number of snapshots to return.
     * @param sortDirection Sort direction by event time: DESC (newest first) or ASC. Defaults to DESC.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getJobProgress(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Array<JOptOptimizationProgress>>;
    public getJobProgress(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Array<JOptOptimizationProgress>>>;
    public getJobProgress(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Array<JOptOptimizationProgress>>>;
    public getJobProgress(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getJobProgress.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getJobProgress.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (limit !== undefined && limit !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>limit, 'limit');
        }
        if (sortDirection !== undefined && sortDirection !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>sortDirection, 'sortDirection');
        }
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<Array<JOptOptimizationProgress>>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/progress`,
            {
                params: queryParameters,
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve the full optimization result for a job.
     * Loads the complete persisted optimization snapshot for the given jobId, scoped to the authenticated tenant. If the result was client-encrypted, provide the original secret via X-Encryption-Secret; for KMS-encrypted or unencrypted results the header can be omitted. The result never carries the license, the webhook signing secret (completionWebhookSecret) or the encryption secret: they are stripped before storage and again on read.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param xEncryptionSecret Client decryption secret. Required only for CLIENT-mode encrypted results. Omit for KMS or unencrypted.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<RestOptimization>;
    public getJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<RestOptimization>>;
    public getJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<RestOptimization>>;
    public getJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getJobResult.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getJobResult.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }
        if (xEncryptionSecret !== undefined && xEncryptionSecret !== null) {
            headers = headers.set('X-Encryption-Secret', String(xEncryptionSecret));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<RestOptimization>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/result`,
            {
                params: queryParameters,
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve the solution payload for a job.
     * Returns the Solution portion of the optimization result only, omitting the full optimization input echo. Useful for lightweight integrations that do not need the complete RestOptimization envelope. If the result was client-encrypted, provide X-Encryption-Secret.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param xEncryptionSecret Client decryption secret. Required only for CLIENT-mode encrypted results.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getJobSolution(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Solution>;
    public getJobSolution(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Solution>>;
    public getJobSolution(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Solution>>;
    public getJobSolution(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getJobSolution.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getJobSolution.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }
        if (xEncryptionSecret !== undefined && xEncryptionSecret !== null) {
            headers = headers.set('X-Encryption-Secret', String(xEncryptionSecret));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<Solution>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/solution`,
            {
                params: queryParameters,
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve the state of a job.
     * Returns the state of the job identified by jobId, scoped to the tenant: QUEUED while it waits in the queue (it starts by itself when a run place is free, or can be cancelled with POST /api/v1/jobs/{jobId}/cancel); RUNNING while it runs; SUCCESS when it ended with a result (stopReason tells whether it finished on its own, was stopped by the user, or was stopped at its max run time or the account\&#39;s run time limit: in each case its best result is the final result); ERROR with a message (also a job that could not start); CANCELLED when it was cancelled while it waited (it never ran), or when it was stopped while the TourOptimizer instance that ran it was lost or stopping, before the run could end (it does not start over and has no result); INTERRUPTED when the TourOptimizer instance that ran it stopped while it ran (a restart included; noticed once that instance\&#39;s heartbeat is older than the lease) for the second time: the first time, the job waits in the queue again (QUEUED) and starts over from its input. A job whose instance stops in an orderly way is handed back to the queue without using that one retry, unless it was stopped: then its run ends with its best result. An INTERRUPTED job can still become SUCCESS or ERROR: if its instance was only paused or cut off and comes back and finishes the run, that end replaces INTERRUPTED (with its stop reason, end time and keep time) and the interruption\&#39;s entry in GET /api/v1/jobs/{jobId}/errors is removed; the revision then goes from 1 to 2, as in the webhook of that end. Also its times, its applied max run time and keep time, and until when its data is kept (keepUntil). Instants are ISO 8601 strings, null when not set. Returns 404 for an unknown job or another tenant\&#39;s. In auth mode returns 403 when optimization is not enabled for the tenant.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getJobState(jobId: string, xTenantId: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<JobStateResponse>;
    public getJobState(jobId: string, xTenantId: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<JobStateResponse>>;
    public getJobState(jobId: string, xTenantId: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<JobStateResponse>>;
    public getJobState(jobId: string, xTenantId: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getJobState.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getJobState.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<JobStateResponse>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/state`,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve status updates for a job.
     * Returns persisted status lifecycle events for the given job (e.g. RUNNING, SUCCESS_WITH_SOLUTION, ERROR). Status events are only persisted if saveStatus was enabled in the MongoOptimizationPersistenceSetting. While the job waits in the queue (QUEUED) its status event is \&quot;Waiting in queue\&quot; (code -2), written when the job is queued and again whenever it goes back to the queue; the run\&#39;s own events follow it (with cycleStatus they replace it in the job\&#39;s one status event).
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param limit Maximum number of events to return.
     * @param sortDirection Sort direction by event time: DESC (newest first) or ASC. Defaults to DESC.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getJobStatus(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Array<JOptOptimizationStatus>>;
    public getJobStatus(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Array<JOptOptimizationStatus>>>;
    public getJobStatus(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Array<JOptOptimizationStatus>>>;
    public getJobStatus(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getJobStatus.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getJobStatus.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (limit !== undefined && limit !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>limit, 'limit');
        }
        if (sortDirection !== undefined && sortDirection !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>sortDirection, 'sortDirection');
        }
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<Array<JOptOptimizationStatus>>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/status`,
            {
                params: queryParameters,
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve warning messages for a job.
     * Returns persisted warning messages for the given job. Warnings are only persisted if saveWarning was enabled in the MongoOptimizationPersistenceSetting.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param limit Maximum number of warnings to return.
     * @param sortDirection Sort direction by event time: DESC (newest first) or ASC. Defaults to DESC.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getJobWarnings(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Array<JOptOptimizationWarning>>;
    public getJobWarnings(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Array<JOptOptimizationWarning>>>;
    public getJobWarnings(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Array<JOptOptimizationWarning>>>;
    public getJobWarnings(jobId: string, xTenantId: string, limit?: number, sortDirection?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getJobWarnings.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getJobWarnings.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (limit !== undefined && limit !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>limit, 'limit');
        }
        if (sortDirection !== undefined && sortDirection !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>sortDirection, 'sortDirection');
        }
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<Array<JOptOptimizationWarning>>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/warnings`,
            {
                params: queryParameters,
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Retrieve the latest requested intermediate result for a job.
     * Loads the latest persisted requested intermediate snapshot for the given jobId, scoped to the authenticated tenant. This reads the distinct requested-result document, leaving GET /api/v1/jobs/{jobId}/result (the final result) untouched. The response body is a projection carrying the deserialized result under result and the TO-owned request metadata under requestInfo (requestVersion, requestTimestamp, and the pass-through resultKind, which is INTERMEDIATE for a requested fetch). The same stored version and timestamp are also returned in the X-Request-Version and X-Request-Timestamp response headers; compare requestInfo.requestVersion (or the header) against the requestVersion handed back by POST /api/v1/jobs/{jobId}/request-result. If the intermediate was client-encrypted, provide the original secret via X-Encryption-Secret.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param xEncryptionSecret Client decryption secret. Required only for CLIENT-mode encrypted results. Omit for KMS or unencrypted.
     * @param timeOut Maximum time to wait for the database response (ISO 8601 duration). Defaults to PT1M.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public getRequestedJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<RequestedOptimizationResultResponse>;
    public getRequestedJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<RequestedOptimizationResultResponse>>;
    public getRequestedJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<RequestedOptimizationResultResponse>>;
    public getRequestedJobResult(jobId: string, xTenantId: string, xEncryptionSecret?: string, timeOut?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling getRequestedJobResult.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling getRequestedJobResult.');
        }

        let queryParameters = new HttpParams({encoder: this.encoder});
        if (timeOut !== undefined && timeOut !== null) {
          queryParameters = this.addToHttpParams(queryParameters,
            <any>timeOut, 'timeOut');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }
        if (xEncryptionSecret !== undefined && xEncryptionSecret !== null) {
            headers = headers.set('X-Encryption-Secret', String(xEncryptionSecret));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.get<RequestedOptimizationResultResponse>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/request-result`,
            {
                params: queryParameters,
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Import a pre-computed optimization result into the database.
     * Persists a RestOptimization payload directly without running the optimizer. The call blocks until the write completes. Returns a JobAcceptedResponse containing the generated jobId, which can be used immediately with GET /api/v1/jobs/{jobId}/result to retrieve the imported result. Persistence must be enabled in the RestOptimization extension settings. The tenant is scoped by the X-Tenant-Id header.
     * @param xTenantId Tenant identifier injected by the API gateway. Scopes the persisted result to this tenant.
     * @param restOptimization 
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public importJob(xTenantId: string, restOptimization: RestOptimization, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<JobAcceptedResponse>;
    public importJob(xTenantId: string, restOptimization: RestOptimization, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<JobAcceptedResponse>>;
    public importJob(xTenantId: string, restOptimization: RestOptimization, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<JobAcceptedResponse>>;
    public importJob(xTenantId: string, restOptimization: RestOptimization, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling importJob.');
        }
        if (restOptimization === null || restOptimization === undefined) {
            throw new Error('Required parameter restOptimization was null or undefined when calling importJob.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        // to determine the Content-Type header
        const consumes: string[] = [
            'application/json'
        ];
        const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
        if (httpContentTypeSelected !== undefined) {
            headers = headers.set('Content-Type', httpContentTypeSelected);
        }

        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<JobAcceptedResponse>(`${this.configuration.basePath}/api/v1/jobs/import`,
            restOptimization,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Search the tenant\&#39;s jobs by their state, queued jobs included.
     * Accepts a JobStateSearch body and returns one entry per job of the tenant, from its job state record: jobId, state, stopReason, submittedAt, queuedAt, startedAt, endedAt, keepUntil, and the ident and creator of the job\&#39;s input when they are stored (not for a job sent with its own encryption secret). Unlike POST /api/v1/jobs/status/search, which lists the jobs that save status entries (saveStatus) by their newest one, it lists every job of the tenant from its record, the jobs that wait in the queue (QUEUED) and the cancelled ones (CANCELLED) included. All fields are optional and combinable: states (empty: every state), submittedDateStart and submittedDateEnd (the submit time), limit and sortDirection (by the submit time, newest first by default). Only the tenant\&#39;s own jobs are listed; nothing of a job\&#39;s input, credentials or webhook is returned. Requires a connected database.
     * @param xTenantId Tenant identifier. Results are scoped to this tenant.
     * @param jobStateSearch 
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public listJobStates(xTenantId: string, jobStateSearch: JobStateSearch, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Array<JobStateSearchResult>>;
    public listJobStates(xTenantId: string, jobStateSearch: JobStateSearch, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Array<JobStateSearchResult>>>;
    public listJobStates(xTenantId: string, jobStateSearch: JobStateSearch, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Array<JobStateSearchResult>>>;
    public listJobStates(xTenantId: string, jobStateSearch: JobStateSearch, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling listJobStates.');
        }
        if (jobStateSearch === null || jobStateSearch === undefined) {
            throw new Error('Required parameter jobStateSearch was null or undefined when calling listJobStates.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        // to determine the Content-Type header
        const consumes: string[] = [
            'application/json'
        ];
        const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
        if (httpContentTypeSelected !== undefined) {
            headers = headers.set('Content-Type', httpContentTypeSelected);
        }

        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<Array<JobStateSearchResult>>(`${this.configuration.basePath}/api/v1/jobs/state/search`,
            jobStateSearch,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Search in-flight optimization jobs by their latest status.
     * Accepts a DatabaseInfoSearch body and returns one entry per job: the newest status row for that job in the status stream collection. Unlike POST /api/v1/jobs/search, which searches completed result blobs, this endpoint also lists jobs that are still running and have not yet produced a result, and jobs that wait in the queue (their newest status row is \&quot;Waiting in queue\&quot;, code -2). All search fields are optional and combinable; an empty body is a free search over the tenant\&#39;s status rows. Results are one per jobId, newest status first. Each entry carries jobId, code, desc, tenantId, and the id-derived timestamp. Code and desc are returned raw (code 782 is terminal done, code -2 waits in the queue, any other value is still running). On-premise only: requires a connected database.
     * @param databaseInfoSearch 
     * @param xTenantId Tenant identifier. Results are scoped to this tenant. In on-premise single-tenant setups this header may be omitted.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public listJobStatus(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Array<StatusInfoSearchResult>>;
    public listJobStatus(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Array<StatusInfoSearchResult>>>;
    public listJobStatus(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Array<StatusInfoSearchResult>>>;
    public listJobStatus(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (databaseInfoSearch === null || databaseInfoSearch === undefined) {
            throw new Error('Required parameter databaseInfoSearch was null or undefined when calling listJobStatus.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        // to determine the Content-Type header
        const consumes: string[] = [
            'application/json'
        ];
        const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
        if (httpContentTypeSelected !== undefined) {
            headers = headers.set('Content-Type', httpContentTypeSelected);
        }

        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<Array<StatusInfoSearchResult>>(`${this.configuration.basePath}/api/v1/jobs/status/search`,
            databaseInfoSearch,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Search persisted optimization jobs and return metadata summaries.
     * Accepts a DatabaseInfoSearch body and returns a stream of metadata summaries for all matching optimization jobs. All fields in the search body are optional and combinable. Results are sorted by upload date, newest first by default. Each entry contains a jobId that can be used directly with GET /api/v1/jobs/{jobId}/result to retrieve the full optimization result. Fields absent for encrypted jobs (creator, ident, status, createdTimeStamp) are omitted from each result entry. On-premise only: requires a connected database.
     * @param databaseInfoSearch 
     * @param xTenantId Tenant identifier. When provided, results are scoped to this tenant. In on-premise single-tenant setups this header may be omitted.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public listJobs(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<Array<DatabaseInfoSearchResult>>;
    public listJobs(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<Array<DatabaseInfoSearchResult>>>;
    public listJobs(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<Array<DatabaseInfoSearchResult>>>;
    public listJobs(databaseInfoSearch: DatabaseInfoSearch, xTenantId?: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (databaseInfoSearch === null || databaseInfoSearch === undefined) {
            throw new Error('Required parameter databaseInfoSearch was null or undefined when calling listJobs.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        // to determine the Content-Type header
        const consumes: string[] = [
            'application/json'
        ];
        const httpContentTypeSelected: string | undefined = this.configuration.selectHeaderContentType(consumes);
        if (httpContentTypeSelected !== undefined) {
            headers = headers.set('Content-Type', httpContentTypeSelected);
        }

        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<Array<DatabaseInfoSearchResult>>(`${this.configuration.basePath}/api/v1/jobs/search`,
            databaseInfoSearch,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Request an intermediate result from a running job.
     * Requests a non-destructive intermediate snapshot from the running optimization identified by jobId. The optimization continues to run; this does not stop it (use POST /api/v1/jobs/{jobId}/stop for that). The requested intermediate is produced asynchronously and persisted under the same jobId as a distinct requested-result document, always overwritten (latest-wins). Returns 202 immediately with the monotonic requestVersion assigned to this request; fetch the persisted intermediate through GET /api/v1/jobs/{jobId}/request-result and treat it as fresh once its stored version reaches the returned requestVersion. Any TourOptimizer instance accepts the request: when another instance runs the job, the request reaches it within one heartbeat interval (15 s by default) and the returned requestVersion is the one that instance stamps. Returns 404 if the job is not running (already completed, still waiting in the queue, or never started) or is owned by a different tenant. In auth mode returns 403 when optimization is not enabled for the tenant.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public requestJobResult(jobId: string, xTenantId: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<JobAcceptedRequestResultResponse>;
    public requestJobResult(jobId: string, xTenantId: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<JobAcceptedRequestResultResponse>>;
    public requestJobResult(jobId: string, xTenantId: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<JobAcceptedRequestResultResponse>>;
    public requestJobResult(jobId: string, xTenantId: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling requestJobResult.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling requestJobResult.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<JobAcceptedRequestResultResponse>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/request-result`,
            null,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

    /**
     * Stop a running job gracefully.
     * Sends a graceful stop signal to the running optimization identified by jobId. The optimizer finishes its current iteration and persists the best result found so far. Returns immediately; the stop may take several seconds to complete. Poll GET /api/v1/jobs/{jobId}/state to confirm termination. Any TourOptimizer instance accepts the stop: when another instance runs the job, the stop reaches it within one heartbeat interval (15 s by default). When that instance is lost or stops before the stop reaches it, the job does not start over: it ends CANCELLED, without a result. When that instance stops after the stop reached the run, the run still ends with its best result; if it does not end within the stop grace (60 s by default), the job ends CANCELLED, without a result. Returns 200 if the job runs and the signal was sent. Returns 404 if the job is not running (already completed, still waiting in the queue, or never started) or is owned by a different tenant; a queued job is cancelled with POST /api/v1/jobs/{jobId}/cancel instead. In auth mode returns 403 when optimization is not enabled for the tenant.
     * @param jobId Unique job identifier from the JobAcceptedResponse.
     * @param xTenantId Tenant identifier injected by the API gateway.
     * @param observe set whether or not to return the data Observable as the body, response or events. defaults to returning the body.
     * @param reportProgress flag to report request and response progress.
     */
    public stopJob(jobId: string, xTenantId: string, observe?: 'body', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<boolean>;
    public stopJob(jobId: string, xTenantId: string, observe?: 'response', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpResponse<boolean>>;
    public stopJob(jobId: string, xTenantId: string, observe?: 'events', reportProgress?: boolean, options?: {httpHeaderAccept?: 'application/json'}): Observable<HttpEvent<boolean>>;
    public stopJob(jobId: string, xTenantId: string, observe: any = 'body', reportProgress: boolean = false, options?: {httpHeaderAccept?: 'application/json'}): Observable<any> {
        if (jobId === null || jobId === undefined) {
            throw new Error('Required parameter jobId was null or undefined when calling stopJob.');
        }
        if (xTenantId === null || xTenantId === undefined) {
            throw new Error('Required parameter xTenantId was null or undefined when calling stopJob.');
        }

        let headers = this.defaultHeaders;
        if (xTenantId !== undefined && xTenantId !== null) {
            headers = headers.set('X-Tenant-Id', String(xTenantId));
        }

        let credential: string | undefined;
        // authentication (TenantId) required
        credential = this.configuration.lookupCredential('TenantId');
        if (credential) {
            headers = headers.set('X-Tenant-Id', credential);
        }

        // authentication (bearerAuth) required
        credential = this.configuration.lookupCredential('bearerAuth');
        if (credential) {
            headers = headers.set('Authorization', 'Bearer ' + credential);
        }

        let httpHeaderAcceptSelected: string | undefined = options && options.httpHeaderAccept;
        if (httpHeaderAcceptSelected === undefined) {
            // to determine the Accept header
            const httpHeaderAccepts: string[] = [
                'application/json'
            ];
            httpHeaderAcceptSelected = this.configuration.selectHeaderAccept(httpHeaderAccepts);
        }
        if (httpHeaderAcceptSelected !== undefined) {
            headers = headers.set('Accept', httpHeaderAcceptSelected);
        }


        let responseType_: 'text' | 'json' = 'json';
        if(httpHeaderAcceptSelected && httpHeaderAcceptSelected.startsWith('text')) {
            responseType_ = 'text';
        }

        return this.httpClient.post<boolean>(`${this.configuration.basePath}/api/v1/jobs/${encodeURIComponent(String(jobId))}/stop`,
            null,
            {
                responseType: <any>responseType_,
                withCredentials: this.configuration.withCredentials,
                headers: headers,
                observe: observe,
                reportProgress: reportProgress
            }
        );
    }

}

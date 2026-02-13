export * from './aPIKeysApi';
import { APIKeysApi } from './aPIKeysApi';
export * from './authenticationApi';
import { AuthenticationApi } from './authenticationApi';
export * from './carbonAttestationApi';
import { CarbonAttestationApi } from './carbonAttestationApi';
export * from './complianceApi';
import { ComplianceApi } from './complianceApi';
export * from './demandResponseApi';
import { DemandResponseApi } from './demandResponseApi';
export * from './developerApi';
import { DeveloperApi } from './developerApi';
export * from './intelApi';
import { IntelApi } from './intelApi';
export * from './settlementApi';
import { SettlementApi } from './settlementApi';
export * from './tenantsApi';
import { TenantsApi } from './tenantsApi';
import * as http from 'http';

export class HttpError extends Error {
    constructor (public response: http.IncomingMessage, public body: any, public statusCode?: number) {
        super('HTTP request failed');
        this.name = 'HttpError';
    }
}

export { RequestFile } from '../model/models';

export const APIS = [APIKeysApi, AuthenticationApi, CarbonAttestationApi, ComplianceApi, DemandResponseApi, DeveloperApi, IntelApi, SettlementApi, TenantsApi];

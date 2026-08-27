"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VerificationStatus = exports.DiditTransactionError = exports.CameraLens = void 0;
// ─── Verification Status ─────────────────────────────────────────────────────
/**
 * The status of a completed verification session.
 */
let VerificationStatus = exports.VerificationStatus = /*#__PURE__*/function (VerificationStatus) {
  /** The user's identity was successfully verified. */
  VerificationStatus["Approved"] = "Approved";
  /** The verification is still being reviewed. */
  VerificationStatus["Pending"] = "Pending";
  /** The verification was declined. */
  VerificationStatus["Declined"] = "Declined";
  return VerificationStatus;
}({}); // ─── Verification Error ──────────────────────────────────────────────────────
/**
 * Error type identifiers returned by the native SDK.
 */
/**
 * Describes an error that occurred during verification.
 */
// ─── Session Data ────────────────────────────────────────────────────────────
/**
 * Data about the verification session.
 */
// ─── Verification Result (Discriminated Union) ──────────────────────────────
/**
 * Returned when the verification flow was completed (approved, pending, or declined).
 */
/**
 * Returned when the user cancelled/dismissed the verification flow.
 */
/**
 * Returned when the verification failed due to an error.
 */
/**
 * The result of a verification flow. Use the `type` field to discriminate.
 *
 * @example
 * ```ts
 * const result = await startVerification(token);
 * switch (result.type) {
 *   case 'completed':
 *     console.log('Session:', result.session.sessionId);
 *     console.log('Status:', result.session.status);
 *     break;
 *   case 'cancelled':
 *     console.log('User cancelled');
 *     break;
 *   case 'failed':
 *     console.log('Error:', result.error.message);
 *     break;
 * }
 * ```
 */
// ─── Configuration Types ─────────────────────────────────────────────────────
/**
 * Which physical camera lens to use for a capture step.
 */
let CameraLens = exports.CameraLens = /*#__PURE__*/function (CameraLens) {
  CameraLens["Front"] = "front";
  CameraLens["Back"] = "back";
  return CameraLens;
}({});
/**
 * Configuration options for the Didit verification SDK.
 */
/**
 * Contact details for automatic session creation.
 */
/**
 * Expected identity details for session creation.
 * These are pre-filled values that the SDK will validate against.
 */
/**
 * Options for starting a verification with a workflow ID.
 */
// ─── Transactions ────────────────────────────────────────────────────────────
/**
 * Monetary or crypto details of a transaction.
 */
/**
 * Payment method of a transaction participant.
 */
/**
 * A transaction participant (subject or counterparty).
 */
/**
 * Travel rule information attached to a transaction.
 */
/**
 * A transaction to submit from the device.
 * Mirrors the Didit transaction wire contract (camelCase aliases).
 */
/**
 * A user action required to complete the transaction.
 */
/**
 * The result of a submitted or fetched transaction.
 */
/**
 * Options for submitting or fetching a transaction.
 */
/**
 * Error categories thrown by {@link submitTransaction} and {@link getTransaction}.
 */
/**
 * Typed error thrown by the transaction methods. Use the `code` field to
 * discriminate; `fieldErrors` carries per-field details for `validation`.
 */
class DiditTransactionError extends Error {
  constructor(code, message, fieldErrors) {
    super(message);
    this.name = 'DiditTransactionError';
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}
exports.DiditTransactionError = DiditTransactionError;
//# sourceMappingURL=types.js.map
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _reactNative = require("react-native");
/**
 * Configuration for the Didit verification SDK.
 * All types must be plain objects for React Native Codegen compatibility.
 */
/**
 * Contact details for session creation.
 */
/**
 * Expected identity details for session creation.
 */
/**
 * Raw verification result returned from native side.
 * The public TypeScript API maps this to a strongly-typed discriminated union.
 */
/**
 * TurboModule specification for the Didit SDK native module.
 * This is the Codegen input that generates native interfaces on both platforms.
 */
var _default = exports.default = _reactNative.TurboModuleRegistry.getEnforcing('SdkReactNative');
//# sourceMappingURL=NativeSdkReactNative.js.map
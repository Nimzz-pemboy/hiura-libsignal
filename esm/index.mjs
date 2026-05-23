// @hiura/libsignal — ESM wrapper
// CJS source di-import via createRequire agar dual module support

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const libsignal = require('../index.js');

export const crypto = libsignal.crypto;
export const curve = libsignal.curve;
export const keyhelper = libsignal.keyhelper;
export const ProtocolAddress = libsignal.ProtocolAddress;
export const SessionBuilder = libsignal.SessionBuilder;
export const SessionCipher = libsignal.SessionCipher;
export const SessionRecord = libsignal.SessionRecord;
export const SignalError = libsignal.SignalError;
export const UntrustedIdentityKeyError = libsignal.UntrustedIdentityKeyError;
export const SessionError = libsignal.SessionError;
export const MessageCounterError = libsignal.MessageCounterError;
export const PreKeyError = libsignal.PreKeyError;

export default libsignal;

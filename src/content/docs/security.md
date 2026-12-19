---
title: "Security model"
---

This preview has not had an independent security audit. Use synthetic data for evaluation.

## Where decryption happens

The CLI or browser unlocks vault keys and decrypts items locally. The server stores ciphertext and manages identities, permissions and audit metadata. Protect client devices and the web delivery chain. A compromised client can see plaintext.

## Keys and signatures

Protocol v2 combines X25519 and ML-KEM-768 for key encapsulation. Vault keys are wrapped with XChaCha20-Poly1305. Both Ed25519 and ML-DSA-65 signatures must verify.

## Recovery and revocation

Personal recovery needs the offline recovery key and an email code valid for ten minutes. Team recovery restores shared access only. Revocation cannot erase copies already read. When a vault requires a new key, the owner must rekey it before writes resume.

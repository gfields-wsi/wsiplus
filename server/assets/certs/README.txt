HTTPS verification bundle

Mozilla CA roots distributed by curl: https://curl.se/ca/cacert.pem
Retrieved: 2026-12-02
Root bundle SHA-256: 427c064216761a1e72a8b30f0d954d08cb6e4435a82091fb865afd20c8497285

Supplemental intermediate: Sectigo Public Server Authentication CA DV R36
Issuer distribution: http://crt.sectigo.com/SectigoPublicServerAuthenticationCADVR36.crt
Intermediate PEM SHA-256: b40358316fd9e1caaaab92c382927d2c13ef51b481eec9371a82e16c86f2a687

The intermediate was verified against the standard Mozilla root bundle before
packaging. It completes chains omitted by some servers. No website leaf
certificate or self-signed exception is trusted. Peer and hostname verification
remain enabled for every request and redirect.

Maintenance: refresh the Mozilla roots from the official curl distribution
and re-verify supplemental intermediates against those roots before releases.
Do not append unverified website certificates.

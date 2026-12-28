# agent-receipt-selftest

This repository exists for one reason: to test that installing
[Agent Receipt](https://github.com/marouane-benikkou/agent-receipt) with one line actually works.

`.github/workflows/agent-receipt.yml` here uses the published action, not a local path:

```yaml
- uses: marouane-benikkou/agent-receipt@v1
  with:
    test-command: npm test
```

Pull requests in this repository are the evidence.

Selftest note: this line exists so a pull request can modify a tracked file.

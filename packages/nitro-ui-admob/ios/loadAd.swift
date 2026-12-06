internal import NitroModules

/// Starts the SDK if needed, then runs an SDK load. SDK failures are rethrown as `"<code>: <message>"`.
@MainActor
func loadAd<Ad>(_ load: () async throws -> Ad) async throws -> Ad {
  try await AdmobInitializer.start().value
  do {
    return try await load()
  } catch {
    let failure = error.admobError
    throw RuntimeError("\(failure.code): \(failure.message)")
  }
}

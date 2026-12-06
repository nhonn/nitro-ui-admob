internal import Foundation
internal import NitroModules
internal import UIKit

/// Calls listeners each time the app returns from the background. Main thread only.
enum AppForegroundObserver {
  private static var listeners: [UUID: any Callback<(), Void>] = [:]
  private static var observer: (any NSObjectProtocol)?

  static func add(_ listener: any Callback<(), Void>) -> AdmobListenerSubscription {
    if observer == nil {
      observer = NotificationCenter.default.addObserver(
        forName: UIApplication.willEnterForegroundNotification, object: nil, queue: .main
      ) { _ in
        for listener in listeners.values {
          listener.callAndForget()
        }
      }
    }
    let id = UUID()
    listeners[id] = listener
    let remove: any Callback<(), Void> = .native {
      listeners.removeValue(forKey: id)
    }
    return AdmobListenerSubscription(remove: remove)
  }
}

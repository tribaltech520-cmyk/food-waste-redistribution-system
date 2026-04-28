import { BellRing } from "lucide-react";
import StatusBadge from "../common/StatusBadge.jsx";

function NotificationPanel({ notifications = [] }) {
  return (
    <div className="glass-panel rounded-4xl p-6 shadow-soft">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/10 p-3">
            <BellRing className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-white">Live alerts</h3>
            <p className="text-sm text-white/70">Realtime updates from the rescue network.</p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {notifications.length ? (
          notifications.slice(0, 5).map((notification) => (
            <div
              key={notification.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-4"
            >
              <div className="mb-2 flex items-center justify-between gap-4">
                <p className="font-medium text-white">{notification.title}</p>
                <StatusBadge value={notification.type || "info"} />
              </div>
              <p className="text-sm text-white/70">{notification.message}</p>
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-6 text-sm text-white/60">
            Notifications will appear here as new food is listed and request statuses change.
          </div>
        )}
      </div>
    </div>
  );
}

export default NotificationPanel;

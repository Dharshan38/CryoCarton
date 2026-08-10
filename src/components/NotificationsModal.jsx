import React from 'react';
import { Bell, ShieldAlert, CheckCircle2, Info, Trash2, Check } from 'lucide-react';

export default function NotificationsModal({ 
  isOpen, 
  onClose, 
  notifications, 
  onMarkAllRead, 
  onClearNotifications,
  onSelectNotification
}) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className={`modal-backdrop ${isOpen ? 'active' : ''}`}>
      <div class="modal-dialog modal-lg">
        <div class="modal-header">
          <div class="flex-gap-12">
            <Bell size={20} class="icon-blue" />
            <div>
              <h3 class="modal-title">Notifications Center</h3>
              <div class="modal-subtitle">
                {unreadCount > 0 ? `${unreadCount} unread system alerts & notifications` : 'All notifications read'}
              </div>
            </div>
          </div>
          <button class="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div class="modal-body" style={{ maxHeight: '420px', overflowY: 'auto' }}>
          <div class="flex-between margin-bottom-12">
            <span class="text-secondary text-sm">Recent System Activity ({notifications.length})</span>
            <div class="flex-gap-8">
              {unreadCount > 0 && (
                <button class="btn btn-outline btn-sm" onClick={onMarkAllRead}>
                  <Check size={14} />
                  Mark All Read
                </button>
              )}
              {notifications.length > 0 && (
                <button class="btn btn-outline btn-sm" onClick={onClearNotifications}>
                  <Trash2 size={14} />
                  Clear
                </button>
              )}
            </div>
          </div>

          {notifications.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
              No notifications present. Your district log is up to date!
            </div>
          ) : (
            <div class="notification-list">
              {notifications.map(n => (
                <div 
                  key={n.id} 
                  className={`notification-item ${!n.read ? 'unread' : ''} ${n.type === 'breach' ? 'notif-breach' : n.type === 'warning' ? 'notif-warning' : ''}`}
                  onClick={() => {
                    if (onSelectNotification) onSelectNotification(n);
                  }}
                >
                  <div class="notif-icon-col">
                    {n.type === 'breach' ? (
                      <ShieldAlert size={18} color="#C5221F" />
                    ) : n.type === 'success' ? (
                      <CheckCircle2 size={18} color="#137333" />
                    ) : (
                      <Info size={18} color="#0B57D0" />
                    )}
                  </div>

                  <div class="notif-content-col">
                    <div class="notif-header">
                      <strong class="notif-title">{n.title}</strong>
                      <span class="notif-time">{n.time}</span>
                    </div>
                    <p class="notif-msg">{n.message}</p>
                  </div>

                  {!n.read && <span class="unread-dot"></span>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-primary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

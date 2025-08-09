// YAGNI (You Aren't Gonna Need It) 

enum NotificationType {
  Push = "push",
  Email = "email",
  SMS = "sms"
}

class NotificationService {
  public sendPushNotification(message: string): void {
    console.log(`Enviando notificação PUSH: ${message}`);
  }
}
export {}
use crate::storage::{interface_language, InterfaceLanguage};

use super::remote::Failure;

pub(super) fn message(failure: Failure) -> &'static str {
    use Failure::*;
    match (interface_language(), failure) {
        (InterfaceLanguage::Zh, SignIn) => "请先登录 Remote AI，再选择远程电脑。",
        (InterfaceLanguage::Zh, Missing) => "当前账号的远程电脑列表里没有这台电脑，请重新选择。",
        (InterfaceLanguage::Zh, Offline) => "目标电脑已离线，请在它上线后重试。",
        (InterfaceLanguage::Zh, Unavailable) => "无法连接远程对话，请确认两台电脑都已打开 Remote AI 桌面应用。",
        (InterfaceLanguage::Zh, Unsupported) => "目标电脑尚不支持远程对话工具，请更新它的 Remote AI 桌面应用。",
        (InterfaceLanguage::Zh, Timeout) => "等待目标电脑超时，请检查连接后重试。",
        (InterfaceLanguage::Zh, Unconfirmed) => "未收到目标电脑的回复。发送结果尚未确认时，请使用相同的请求标识和内容重试。",
        (InterfaceLanguage::En, SignIn) => "Sign in to Remote AI to choose a remote computer.",
        (InterfaceLanguage::En, Missing) => "This computer is missing from your account’s remote computer list. Select it again.",
        (InterfaceLanguage::En, Offline) => "The selected computer is offline. Try again when it is online.",
        (InterfaceLanguage::En, Unavailable) => "Could not connect to remote conversations. Make sure Remote AI is open on both computers.",
        (InterfaceLanguage::En, Unsupported) => "Update Remote AI on the selected computer to use remote conversation tools.",
        (InterfaceLanguage::En, Timeout) => "The selected computer took too long to respond. Check the connection and try again.",
        (InterfaceLanguage::En, Unconfirmed) => "The selected computer did not reply. For an unconfirmed send, retry with the same request ID and content.",
        (InterfaceLanguage::Ja, SignIn) => "リモートのコンピューターを選ぶには、Remote AI にログインしてください。",
        (InterfaceLanguage::Ja, Missing) => "このコンピューターは現在のアカウントの一覧にありません。もう一度選択してください。",
        (InterfaceLanguage::Ja, Offline) => "選択したコンピューターはオフラインです。オンラインになってから再試行してください。",
        (InterfaceLanguage::Ja, Unavailable) => "リモートの会話に接続できません。両方のコンピューターで Remote AI が開いているか確認してください。",
        (InterfaceLanguage::Ja, Unsupported) => "リモートの会話ツールを使うには、選択したコンピューターの Remote AI を更新してください。",
        (InterfaceLanguage::Ja, Timeout) => "選択したコンピューターの応答がタイムアウトしました。接続を確認して再試行してください。",
        (InterfaceLanguage::Ja, Unconfirmed) => "選択したコンピューターから応答がありません。送信を確認できない場合は、同じリクエスト ID と内容で再試行してください。",
        (InterfaceLanguage::Ru, SignIn) => "Войдите в Remote AI, чтобы выбрать удалённый компьютер.",
        (InterfaceLanguage::Ru, Missing) => "Этого компьютера нет в списке вашей учётной записи. Выберите его ещё раз.",
        (InterfaceLanguage::Ru, Offline) => "Выбранный компьютер не в сети. Повторите попытку, когда он подключится.",
        (InterfaceLanguage::Ru, Unavailable) => "Не удалось подключиться к удалённым беседам. Убедитесь, что Remote AI открыт на обоих компьютерах.",
        (InterfaceLanguage::Ru, Unsupported) => "Обновите Remote AI на выбранном компьютере, чтобы управлять его беседами.",
        (InterfaceLanguage::Ru, Timeout) => "Время ожидания ответа истекло. Проверьте соединение и повторите попытку.",
        (InterfaceLanguage::Ru, Unconfirmed) => "Выбранный компьютер не ответил. Если отправка не подтверждена, повторите запрос с тем же идентификатором и содержимым.",
    }
}

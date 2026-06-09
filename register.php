<?php
$success = isset($_GET['success']);
$error = $_GET['error'] ?? '';
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Регистрация | AutoLux</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="auth-page">
        <div class="auth-shell glass">
            <div class="auth-brand">
                <div class="logo-icon">A</div>
                <div>
                    <div class="auth-kicker">AutoLux</div>
                    <h1 class="auth-title">Регистрация</h1>
                </div>
            </div>

            <p class="auth-sub">Создайте аккаунт, чтобы публиковать объявления и сохранять понравившиеся автомобили.</p>

            <?php if ($success): ?>
                <div class="auth-alert auth-success">Регистрация успешно завершена.</div>
            <?php elseif ($error): ?>
                <div class="auth-alert auth-error">
                    <?php
                        if ($error === 'duplicate') echo 'Пользователь с таким email уже существует.';
                        elseif ($error === 'password') echo 'Пароли не совпадают.';
                        elseif ($error === 'email') echo 'Введите корректный email.';
                        elseif ($error === 'database') echo 'Ошибка базы данных. Попробуйте позже.';
                        elseif ($error === 'required') echo 'Заполните все обязательные поля.';
                        else echo 'Не удалось выполнить регистрацию.';
                    ?>
                </div>
            <?php endif; ?>

            <form class="auth-form" action="save_user.php" method="POST">
                <label class="label" for="name">Имя</label>
                <input class="input" type="text" id="name" name="name" placeholder="Ваше имя" required>

                <label class="label" for="email" style="margin-top:1rem;">Email</label>
                <input class="input" type="email" id="email" name="email" placeholder="name@example.com" required>

                <label class="label" for="password" style="margin-top:1rem;">Пароль</label>
                <input class="input" type="password" id="password" name="password" placeholder="Введите пароль" required>

                <label class="label" for="password_confirm" style="margin-top:1rem;">Подтвердите пароль</label>
                <input class="input" type="password" id="password_confirm" name="password_confirm" placeholder="Повторите пароль" required>

                <button class="btn btn-primary auth-submit" type="submit">Создать аккаунт</button>
            </form>

            <div class="auth-footer">
                <a href="index.html">Вернуться на главную</a>
                <span>Уже есть аккаунт? Пока вход не добавлен.</span>
            </div>
        </div>
    </main>
</body>
</html>
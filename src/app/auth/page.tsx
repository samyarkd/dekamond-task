import Card from "~/components/ui/card";

import LoginForm from "~/components/auth/login-form";
import styles from "~/styles/auth/index.module.scss";

export default function Login() {
  return (
    <main className={styles.main}>
      <Card className={styles.loginCard}>
        <LoginForm />
      </Card>
    </main>
  );
}

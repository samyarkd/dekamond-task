"use static";
import Button from "~/components/ui/button";
import Card from "~/components/ui/card";
import Input from "~/components/ui/input";

import styles from "~/styles/auth/index.module.scss";

export default function Login() {
  return (
    <main className={styles.main}>
      <Card className={styles.loginCard}>
        <Input placeholder="09123456789" id="phone" label="Phone Number" />
        <Button size="sm" variant="ghost">
          Login
        </Button>
      </Card>
    </main>
  );
}

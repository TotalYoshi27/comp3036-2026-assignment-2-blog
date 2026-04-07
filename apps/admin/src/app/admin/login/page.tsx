export default function LoginPage() {
  return (
    <main>
      <h1>Admin Login</h1>

      <form action="/api/login" method="POST">
        <input
          name="password"
          type="password"
          placeholder="Enter password"
        />
        <button type="submit">Login</button>
      </form>
    </main>
  );
}

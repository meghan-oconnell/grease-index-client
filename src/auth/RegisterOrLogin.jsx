export default function RegisterOrLogin() {
  return (
    <>
      <h1>Register or Login</h1>
      <form action="">
        <label>
          Username:
          <input name="username" />
        </label>
        <label>
          Password:
          <input name="password" />
        </label>
        <button>Get in</button>
      </form>
    </>
  );
}

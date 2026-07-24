import { Form, useActionData, useNavigation } from 'react-router'

interface ActionData {
  error?: string
}

export default function Login() {
  const actionData = useActionData() as ActionData | undefined
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'

  return (
    <Form method="post" className="flex flex-col gap-4 max-w-sm">
      <h1>Admin login</h1>

      <label className="flex flex-col gap-1">
        Username
        <input type="text" name="username" required autoFocus />
      </label>

      <label className="flex flex-col gap-1">
        Password
        <input type="password" name="password" required />
      </label>

      {actionData?.error && <p role="alert">{actionData.error}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </button>
    </Form>
  )
}

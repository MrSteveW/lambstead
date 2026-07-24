import { Form } from 'react-router'

export default function Admin() {
    return(
        <div>
            <div>Welcome to admin-only</div>
            <Form method="post">
                <button type="submit">Log out</button>
            </Form>
        </div>
    )
}

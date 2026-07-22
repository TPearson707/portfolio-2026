import * as React from 'react';

interface EmailTemplateProps {
    email: string;
    message: string;
}

export function EmailTemplate({ email, message }: EmailTemplateProps) {
    return (
        <div>
            <p><strong>From: </strong>{email}</p>
            <p>{message}</p>
        </div>
    );
}
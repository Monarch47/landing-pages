// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ButtonProps {{
    content: ReactNode;
    onChange?: (value: Options) => void;
}}

export default function Button({{ label, onSubmit }}: ModalProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onSubmit?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Open'}}
            </button>
        </div>
    );
}}

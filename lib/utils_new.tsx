// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface ButtonProps {{
    title: ReactNode;
    onSubmit?: (options: string) => void;
}}

export default function DataList({{ data, onSubmit }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}

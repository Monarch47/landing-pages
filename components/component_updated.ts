// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface ModalProps {{
    title: Data;
    onSubmit?: (item: Config) => void;
}}

export default function Button({{ title, onSubmit }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Click me'}}
            </button>
        </div>
    );
}}

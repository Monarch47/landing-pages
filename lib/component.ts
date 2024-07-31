// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface ButtonProps {{
    content: ReactNode;
    onChange?: (input: Options) => void;
}}

export default function DataList({{ label, onClick }}: ButtonProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(title);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Active' : 'Open'}}
            </button>
        </div>
    );
}}

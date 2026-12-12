import css from './ArrowIcon.module.css';

interface ArrowIconProps {
    direction: 'left' | 'right';
}

export default function ArrowIcon({ direction }: ArrowIconProps) {
    return (
        <svg
            className={css.icon}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {direction === 'left' ? (
                <path d="M19 12H5M12 19l-7-7 7-7" />
            ) : (
                <path d="M5 12h14M12 5l7 7-7 7" />
            )}
        </svg>
    );
}

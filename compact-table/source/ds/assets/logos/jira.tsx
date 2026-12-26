function Jira({ className }: { className?: string }) {
  return (
    <svg
      viewBox="2 1 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M21.1643 2.28735H11.5265C11.5265 4.61406 13.4763 6.50791 15.8718 6.50791H17.6545V8.15824C17.6545 10.4849 19.6045 12.3788 22 12.3788V3.09899C22 2.63906 21.6379 2.28735 21.1643 2.28735Z"
        fill="var(--logo-color-jira-1)"
      />
      <path
        d="M16.4011 6.94071H6.7632C6.7632 9.26743 8.71307 11.1613 11.1086 11.1613H12.8913V12.8387C12.8913 15.1654 14.8413 17.0593 17.2368 17.0593V7.75233C17.2368 7.31948 16.8746 6.94071 16.4011 6.94071Z"
        fill="url(#jira-gradient-1)"
      />
      <path
        d="M11.6379 11.6212H2C2 13.9479 3.94987 15.8418 6.34542 15.8418H8.12816V17.4921C8.12816 19.8188 10.078 21.7127 12.4735 21.7127V12.4328C12.4735 11.9729 12.0836 11.6212 11.6379 11.6212Z"
        fill="url(#jira-gradient-2)"
      />
      <defs>
        <linearGradient
          id="jira-gradient-1"
          x1="17.0317"
          y1="6.96406"
          x2="13.0571"
          y2="11.1842"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.176" stopColor="var(--logo-color-jira-2)" />
          <stop offset="1" stopColor="var(--logo-color-jira-1)" />
        </linearGradient>
        <linearGradient
          id="jira-gradient-2"
          x1="12.5364"
          y1="11.6523"
          x2="7.933"
          y2="16.2638"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.176" stopColor="var(--logo-color-jira-2)" />
          <stop offset="1" stopColor="var(--logo-color-jira-1)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export { Jira }

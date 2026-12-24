// DevOps Learning Dashboard — topic data (generated topic list, basic to advanced)
const SECTIONS = [
  "Linux",
  "Git",
  "Docker",
  "Kubernetes",
  "AWS",
  "Terraform",
  "CI/CD",
  "Monitoring",
  "SRE",
  "AIOps & GenAI"
];

const TOPICS = [
  {
    "id": "linux-linux-filesystem-hierarchy-paths",
    "section": "Linux",
    "title": "Linux filesystem hierarchy & paths",
    "level": "Beginner",
    "summary": "Understand Linux filesystem hierarchy & paths in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Linux filesystem hierarchy & paths",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Linux filesystem hierarchy & paths definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Linux filesystem hierarchy & paths in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Linux filesystem hierarchy & paths breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-essential-file-commands-ls-cp-mv-rm",
    "section": "Linux",
    "title": "Essential file commands (ls, cp, mv, rm)",
    "level": "Beginner",
    "summary": "Understand Essential file commands (ls, cp, mv, rm) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Essential file commands (ls, cp, mv, rm)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Essential file commands (ls, cp, mv, rm) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Essential file commands (ls, cp, mv, rm) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Essential file commands (ls, cp, mv, rm) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-file-permissions-ownership-chmod-chown",
    "section": "Linux",
    "title": "File permissions & ownership (chmod, chown)",
    "level": "Beginner",
    "summary": "Understand File permissions & ownership (chmod, chown) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind File permissions & ownership (chmod, chown)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising File permissions & ownership (chmod, chown) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain File permissions & ownership (chmod, chown) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to File permissions & ownership (chmod, chown) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-users-groups-sudo",
    "section": "Linux",
    "title": "Users, groups & sudo",
    "level": "Beginner",
    "summary": "Understand Users, groups & sudo in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Users, groups & sudo",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Users, groups & sudo definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Users, groups & sudo in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Users, groups & sudo breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-process-management-ps-top-kill-signals",
    "section": "Linux",
    "title": "Process management (ps, top, kill, signals)",
    "level": "Beginner",
    "summary": "Understand Process management (ps, top, kill, signals) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Process management (ps, top, kill, signals)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Process management (ps, top, kill, signals) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Process management (ps, top, kill, signals) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Process management (ps, top, kill, signals) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-package-management-apt-yum-dnf",
    "section": "Linux",
    "title": "Package management (apt/yum/dnf)",
    "level": "Beginner",
    "summary": "Understand Package management (apt/yum/dnf) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Package management (apt/yum/dnf)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Package management (apt/yum/dnf) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Package management (apt/yum/dnf) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Package management (apt/yum/dnf) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-systemd-services-systemctl-journalctl",
    "section": "Linux",
    "title": "Systemd & services (systemctl, journalctl)",
    "level": "Beginner",
    "summary": "Understand Systemd & services (systemctl, journalctl) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Systemd & services (systemctl, journalctl)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Systemd & services (systemctl, journalctl) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Systemd & services (systemctl, journalctl) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Systemd & services (systemctl, journalctl) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-networking-basics-ip-ss-curl-dig",
    "section": "Linux",
    "title": "Networking basics (ip, ss, curl, dig)",
    "level": "Beginner",
    "summary": "Understand Networking basics (ip, ss, curl, dig) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Networking basics (ip, ss, curl, dig)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Networking basics (ip, ss, curl, dig) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Networking basics (ip, ss, curl, dig) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Networking basics (ip, ss, curl, dig) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-ssh-key-based-authentication",
    "section": "Linux",
    "title": "SSH & key-based authentication",
    "level": "Intermediate",
    "summary": "Understand SSH & key-based authentication in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind SSH & key-based authentication",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising SSH & key-based authentication definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain SSH & key-based authentication in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to SSH & key-based authentication breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-shell-scripting-basics-variables",
    "section": "Linux",
    "title": "Shell scripting basics & variables",
    "level": "Intermediate",
    "summary": "Understand Shell scripting basics & variables in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Shell scripting basics & variables",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Shell scripting basics & variables definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Shell scripting basics & variables in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Shell scripting basics & variables breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-text-processing-grep-awk-sed-cut",
    "section": "Linux",
    "title": "Text processing (grep, awk, sed, cut)",
    "level": "Intermediate",
    "summary": "Understand Text processing (grep, awk, sed, cut) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Text processing (grep, awk, sed, cut)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Text processing (grep, awk, sed, cut) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Text processing (grep, awk, sed, cut) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Text processing (grep, awk, sed, cut) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-disk-memory-cpu-troubleshooting",
    "section": "Linux",
    "title": "Disk, memory & CPU troubleshooting",
    "level": "Intermediate",
    "summary": "Understand Disk, memory & CPU troubleshooting in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Disk, memory & CPU troubleshooting",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Disk, memory & CPU troubleshooting definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Disk, memory & CPU troubleshooting in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Disk, memory & CPU troubleshooting breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-logs-log-rotation",
    "section": "Linux",
    "title": "Logs & log rotation",
    "level": "Intermediate",
    "summary": "Understand Logs & log rotation in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Logs & log rotation",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Logs & log rotation definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Logs & log rotation in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Logs & log rotation breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-cron-scheduled-jobs",
    "section": "Linux",
    "title": "Cron & scheduled jobs",
    "level": "Intermediate",
    "summary": "Understand Cron & scheduled jobs in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Cron & scheduled jobs",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Cron & scheduled jobs definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Cron & scheduled jobs in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Cron & scheduled jobs breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-environment-variables-shell-profiles",
    "section": "Linux",
    "title": "Environment variables & shell profiles",
    "level": "Advanced",
    "summary": "Understand Environment variables & shell profiles in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Environment variables & shell profiles",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Environment variables & shell profiles definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Environment variables & shell profiles in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Environment variables & shell profiles breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-firewall-basics-ufw-firewalld",
    "section": "Linux",
    "title": "Firewall basics (ufw / firewalld)",
    "level": "Advanced",
    "summary": "Understand Firewall basics (ufw / firewalld) in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Firewall basics (ufw / firewalld)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Firewall basics (ufw / firewalld) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Firewall basics (ufw / firewalld) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Firewall basics (ufw / firewalld) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-linux-performance-tuning-basics",
    "section": "Linux",
    "title": "Linux performance tuning basics",
    "level": "Advanced",
    "summary": "Understand Linux performance tuning basics in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Linux performance tuning basics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Linux performance tuning basics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Linux performance tuning basics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Linux performance tuning basics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "linux-hardening-security-best-practices",
    "section": "Linux",
    "title": "Hardening & security best practices",
    "level": "Advanced",
    "summary": "Understand Hardening & security best practices in Linux: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Hardening & security best practices",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Linux"
    ],
    "command": "ls -la /var/log",
    "commandNote": "Lists files (-l long format, -a include hidden) in /var/log.",
    "mistakes": [
      "Memorising Hardening & security best practices definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Hardening & security best practices in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Hardening & security best practices breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-git-init-clone-status-add-commit",
    "section": "Git",
    "title": "Git init, clone, status, add, commit",
    "level": "Beginner",
    "summary": "Understand Git init, clone, status, add, commit in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Git init, clone, status, add, commit",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Git init, clone, status, add, commit definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Git init, clone, status, add, commit in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Git init, clone, status, add, commit breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-branching-merging",
    "section": "Git",
    "title": "Branching & merging",
    "level": "Beginner",
    "summary": "Understand Branching & merging in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Branching & merging",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Branching & merging definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Branching & merging in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Branching & merging breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-remote-repositories-fetch-pull-push",
    "section": "Git",
    "title": "Remote repositories (fetch, pull, push)",
    "level": "Beginner",
    "summary": "Understand Remote repositories (fetch, pull, push) in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Remote repositories (fetch, pull, push)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Remote repositories (fetch, pull, push) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Remote repositories (fetch, pull, push) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Remote repositories (fetch, pull, push) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-undoing-changes-restore-reset-revert",
    "section": "Git",
    "title": "Undoing changes (restore, reset, revert)",
    "level": "Beginner",
    "summary": "Understand Undoing changes (restore, reset, revert) in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Undoing changes (restore, reset, revert)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Undoing changes (restore, reset, revert) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Undoing changes (restore, reset, revert) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Undoing changes (restore, reset, revert) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-stash-cherry-pick",
    "section": "Git",
    "title": "Stash & cherry-pick",
    "level": "Beginner",
    "summary": "Understand Stash & cherry-pick in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Stash & cherry-pick",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Stash & cherry-pick definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Stash & cherry-pick in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Stash & cherry-pick breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-rebase-vs-merge",
    "section": "Git",
    "title": "Rebase vs merge",
    "level": "Beginner",
    "summary": "Understand Rebase vs merge in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Rebase vs merge",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Rebase vs merge definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Rebase vs merge in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Rebase vs merge breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-resolving-merge-conflicts",
    "section": "Git",
    "title": "Resolving merge conflicts",
    "level": "Beginner",
    "summary": "Understand Resolving merge conflicts in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Resolving merge conflicts",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Resolving merge conflicts definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Resolving merge conflicts in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Resolving merge conflicts breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-git-log-diff-blame",
    "section": "Git",
    "title": "Git log, diff & blame",
    "level": "Intermediate",
    "summary": "Understand Git log, diff & blame in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Git log, diff & blame",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Git log, diff & blame definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Git log, diff & blame in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Git log, diff & blame breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-tags-releases",
    "section": "Git",
    "title": "Tags & releases",
    "level": "Intermediate",
    "summary": "Understand Tags & releases in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Tags & releases",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Tags & releases definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Tags & releases in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Tags & releases breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-pull-requests-code-review-workflow",
    "section": "Git",
    "title": "Pull requests & code review workflow",
    "level": "Intermediate",
    "summary": "Understand Pull requests & code review workflow in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Pull requests & code review workflow",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Pull requests & code review workflow definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Pull requests & code review workflow in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Pull requests & code review workflow breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-gitflow-trunk-based-development",
    "section": "Git",
    "title": "Gitflow & trunk-based development",
    "level": "Intermediate",
    "summary": "Understand Gitflow & trunk-based development in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Gitflow & trunk-based development",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Gitflow & trunk-based development definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Gitflow & trunk-based development in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Gitflow & trunk-based development breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-gitignore-repository-hygiene",
    "section": "Git",
    "title": ".gitignore & repository hygiene",
    "level": "Intermediate",
    "summary": "Understand .gitignore & repository hygiene in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind .gitignore & repository hygiene",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising .gitignore & repository hygiene definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain .gitignore & repository hygiene in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to .gitignore & repository hygiene breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-ssh-keys-signed-commits",
    "section": "Git",
    "title": "SSH keys & signed commits",
    "level": "Advanced",
    "summary": "Understand SSH keys & signed commits in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind SSH keys & signed commits",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising SSH keys & signed commits definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain SSH keys & signed commits in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to SSH keys & signed commits breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-git-hooks",
    "section": "Git",
    "title": "Git hooks",
    "level": "Advanced",
    "summary": "Understand Git hooks in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Git hooks",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Git hooks definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Git hooks in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Git hooks breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-submodules-monorepos",
    "section": "Git",
    "title": "Submodules & monorepos",
    "level": "Advanced",
    "summary": "Understand Submodules & monorepos in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Submodules & monorepos",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Submodules & monorepos definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Submodules & monorepos in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Submodules & monorepos breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "git-recovering-lost-commits-reflog",
    "section": "Git",
    "title": "Recovering lost commits (reflog)",
    "level": "Advanced",
    "summary": "Understand Recovering lost commits (reflog) in Git: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Recovering lost commits (reflog)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Git"
    ],
    "command": "git status && git add . && git commit -m \"message\"",
    "commandNote": "Shows state, stages changes, records a commit.",
    "mistakes": [
      "Memorising Recovering lost commits (reflog) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Recovering lost commits (reflog) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Recovering lost commits (reflog) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-containers-vs-virtual-machines",
    "section": "Docker",
    "title": "Containers vs virtual machines",
    "level": "Beginner",
    "summary": "Understand Containers vs virtual machines in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Containers vs virtual machines",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Containers vs virtual machines definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Containers vs virtual machines in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Containers vs virtual machines breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-images-containers-registries",
    "section": "Docker",
    "title": "Images, containers & registries",
    "level": "Beginner",
    "summary": "Understand Images, containers & registries in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Images, containers & registries",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Images, containers & registries definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Images, containers & registries in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Images, containers & registries breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-docker-run-its-arguments",
    "section": "Docker",
    "title": "docker run & its arguments",
    "level": "Beginner",
    "summary": "docker run creates and starts a container; flags control detach mode, ports, volumes, env vars, name and restart policy.",
    "keyPoints": [
      "Core idea behind docker run & its arguments",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising docker run & its arguments definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain docker run & its arguments in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to docker run & its arguments breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-dockerfile-instructions",
    "section": "Docker",
    "title": "Dockerfile instructions",
    "level": "Beginner",
    "summary": "Understand Dockerfile instructions in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Dockerfile instructions",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Dockerfile instructions definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Dockerfile instructions in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Dockerfile instructions breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-building-tagging-images",
    "section": "Docker",
    "title": "Building & tagging images",
    "level": "Beginner",
    "summary": "Understand Building & tagging images in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Building & tagging images",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Building & tagging images definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Building & tagging images in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Building & tagging images breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-volumes-bind-mounts",
    "section": "Docker",
    "title": "Volumes & bind mounts",
    "level": "Beginner",
    "summary": "Understand Volumes & bind mounts in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Volumes & bind mounts",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Volumes & bind mounts definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Volumes & bind mounts in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Volumes & bind mounts breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-docker-networking",
    "section": "Docker",
    "title": "Docker networking",
    "level": "Beginner",
    "summary": "Understand Docker networking in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Docker networking",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Docker networking definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Docker networking in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Docker networking breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-environment-variables-env-files",
    "section": "Docker",
    "title": "Environment variables & .env files",
    "level": "Beginner",
    "summary": "Understand Environment variables & .env files in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Environment variables & .env files",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Environment variables & .env files definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Environment variables & .env files in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Environment variables & .env files breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-docker-compose",
    "section": "Docker",
    "title": "Docker Compose",
    "level": "Intermediate",
    "summary": "Understand Docker Compose in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Docker Compose",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Docker Compose definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Docker Compose in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Docker Compose breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-multi-stage-builds",
    "section": "Docker",
    "title": "Multi-stage builds",
    "level": "Intermediate",
    "summary": "Understand Multi-stage builds in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Multi-stage builds",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Multi-stage builds definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Multi-stage builds in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Multi-stage builds breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-image-size-optimisation",
    "section": "Docker",
    "title": "Image size optimisation",
    "level": "Intermediate",
    "summary": "Understand Image size optimisation in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Image size optimisation",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Image size optimisation definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Image size optimisation in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Image size optimisation breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-docker-hub-private-registries-ecr",
    "section": "Docker",
    "title": "Docker Hub & private registries (ECR)",
    "level": "Intermediate",
    "summary": "Understand Docker Hub & private registries (ECR) in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Docker Hub & private registries (ECR)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Docker Hub & private registries (ECR) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Docker Hub & private registries (ECR) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Docker Hub & private registries (ECR) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-container-logs-exec-debugging",
    "section": "Docker",
    "title": "Container logs & exec debugging",
    "level": "Intermediate",
    "summary": "Understand Container logs & exec debugging in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Container logs & exec debugging",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Container logs & exec debugging definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Container logs & exec debugging in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Container logs & exec debugging breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-resource-limits-cpu-memory",
    "section": "Docker",
    "title": "Resource limits (CPU / memory)",
    "level": "Intermediate",
    "summary": "Understand Resource limits (CPU / memory) in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Resource limits (CPU / memory)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Resource limits (CPU / memory) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Resource limits (CPU / memory) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Resource limits (CPU / memory) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-docker-security-best-practices",
    "section": "Docker",
    "title": "Docker security best practices",
    "level": "Intermediate",
    "summary": "Understand Docker security best practices in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Docker security best practices",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Docker security best practices definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Docker security best practices in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Docker security best practices breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-healthchecks",
    "section": "Docker",
    "title": "Healthchecks",
    "level": "Advanced",
    "summary": "Understand Healthchecks in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Healthchecks",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Healthchecks definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Healthchecks in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Healthchecks breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-container-restart-policies",
    "section": "Docker",
    "title": "Container restart policies",
    "level": "Advanced",
    "summary": "Understand Container restart policies in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Container restart policies",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Container restart policies definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Container restart policies in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Container restart policies breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-troubleshooting-crashloop-exit-codes",
    "section": "Docker",
    "title": "Troubleshooting CrashLoop / exit codes",
    "level": "Advanced",
    "summary": "Understand Troubleshooting CrashLoop / exit codes in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Troubleshooting CrashLoop / exit codes",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Troubleshooting CrashLoop / exit codes definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Troubleshooting CrashLoop / exit codes in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Troubleshooting CrashLoop / exit codes breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "docker-production-docker-practices",
    "section": "Docker",
    "title": "Production Docker practices",
    "level": "Advanced",
    "summary": "Understand Production Docker practices in Docker: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Production Docker practices",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Docker"
    ],
    "command": "docker run -d -p 8080:80 --name app nginx",
    "commandNote": "-d detached, -p host:container port, --name container name.",
    "mistakes": [
      "Memorising Production Docker practices definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Production Docker practices in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Production Docker practices breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-kubernetes-architecture-control-plane-nodes",
    "section": "Kubernetes",
    "title": "Kubernetes architecture (control plane & nodes)",
    "level": "Beginner",
    "summary": "Understand Kubernetes architecture (control plane & nodes) in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Kubernetes architecture (control plane & nodes)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Kubernetes architecture (control plane & nodes) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Kubernetes architecture (control plane & nodes) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Kubernetes architecture (control plane & nodes) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-pods-containers",
    "section": "Kubernetes",
    "title": "Pods & containers",
    "level": "Beginner",
    "summary": "Understand Pods & containers in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Pods & containers",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Pods & containers definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Pods & containers in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Pods & containers breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-deployments-replicasets",
    "section": "Kubernetes",
    "title": "Deployments & ReplicaSets",
    "level": "Beginner",
    "summary": "Understand Deployments & ReplicaSets in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Deployments & ReplicaSets",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Deployments & ReplicaSets definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Deployments & ReplicaSets in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Deployments & ReplicaSets breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-services-clusterip-nodeport-loadbalancer",
    "section": "Kubernetes",
    "title": "Services (ClusterIP, NodePort, LoadBalancer)",
    "level": "Beginner",
    "summary": "Understand Services (ClusterIP, NodePort, LoadBalancer) in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Services (ClusterIP, NodePort, LoadBalancer)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Services (ClusterIP, NodePort, LoadBalancer) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Services (ClusterIP, NodePort, LoadBalancer) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Services (ClusterIP, NodePort, LoadBalancer) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-configmaps-secrets",
    "section": "Kubernetes",
    "title": "ConfigMaps & Secrets",
    "level": "Beginner",
    "summary": "Understand ConfigMaps & Secrets in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind ConfigMaps & Secrets",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising ConfigMaps & Secrets definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain ConfigMaps & Secrets in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to ConfigMaps & Secrets breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-namespaces-resource-quotas",
    "section": "Kubernetes",
    "title": "Namespaces & resource quotas",
    "level": "Beginner",
    "summary": "Understand Namespaces & resource quotas in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Namespaces & resource quotas",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Namespaces & resource quotas definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Namespaces & resource quotas in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Namespaces & resource quotas breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-volumes-persistentvolumeclaims",
    "section": "Kubernetes",
    "title": "Volumes & PersistentVolumeClaims",
    "level": "Beginner",
    "summary": "Understand Volumes & PersistentVolumeClaims in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Volumes & PersistentVolumeClaims",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Volumes & PersistentVolumeClaims definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Volumes & PersistentVolumeClaims in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Volumes & PersistentVolumeClaims breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-ingress-ingress-controllers",
    "section": "Kubernetes",
    "title": "Ingress & Ingress controllers",
    "level": "Beginner",
    "summary": "Understand Ingress & Ingress controllers in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Ingress & Ingress controllers",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Ingress & Ingress controllers definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Ingress & Ingress controllers in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Ingress & Ingress controllers breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-probes-liveness-readiness-startup",
    "section": "Kubernetes",
    "title": "Probes (liveness, readiness, startup)",
    "level": "Intermediate",
    "summary": "Understand Probes (liveness, readiness, startup) in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Probes (liveness, readiness, startup)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Probes (liveness, readiness, startup) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Probes (liveness, readiness, startup) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Probes (liveness, readiness, startup) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-requests-limits-qos-classes",
    "section": "Kubernetes",
    "title": "Requests, limits & QoS classes",
    "level": "Intermediate",
    "summary": "Understand Requests, limits & QoS classes in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Requests, limits & QoS classes",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Requests, limits & QoS classes definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Requests, limits & QoS classes in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Requests, limits & QoS classes breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-horizontal-pod-autoscaler-hpa",
    "section": "Kubernetes",
    "title": "Horizontal Pod Autoscaler (HPA)",
    "level": "Intermediate",
    "summary": "Understand Horizontal Pod Autoscaler (HPA) in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Horizontal Pod Autoscaler (HPA)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Horizontal Pod Autoscaler (HPA) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Horizontal Pod Autoscaler (HPA) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Horizontal Pod Autoscaler (HPA) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-rolling-updates-rollbacks",
    "section": "Kubernetes",
    "title": "Rolling updates & rollbacks",
    "level": "Intermediate",
    "summary": "Understand Rolling updates & rollbacks in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Rolling updates & rollbacks",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Rolling updates & rollbacks definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Rolling updates & rollbacks in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Rolling updates & rollbacks breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-statefulsets-daemonsets",
    "section": "Kubernetes",
    "title": "StatefulSets & DaemonSets",
    "level": "Intermediate",
    "summary": "Understand StatefulSets & DaemonSets in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind StatefulSets & DaemonSets",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising StatefulSets & DaemonSets definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain StatefulSets & DaemonSets in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to StatefulSets & DaemonSets breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-jobs-cronjobs",
    "section": "Kubernetes",
    "title": "Jobs & CronJobs",
    "level": "Intermediate",
    "summary": "Understand Jobs & CronJobs in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Jobs & CronJobs",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Jobs & CronJobs definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Jobs & CronJobs in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Jobs & CronJobs breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-rbac-serviceaccounts",
    "section": "Kubernetes",
    "title": "RBAC & ServiceAccounts",
    "level": "Intermediate",
    "summary": "Understand RBAC & ServiceAccounts in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind RBAC & ServiceAccounts",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising RBAC & ServiceAccounts definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain RBAC & ServiceAccounts in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to RBAC & ServiceAccounts breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-networkpolicies",
    "section": "Kubernetes",
    "title": "NetworkPolicies",
    "level": "Advanced",
    "summary": "Understand NetworkPolicies in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind NetworkPolicies",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising NetworkPolicies definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain NetworkPolicies in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to NetworkPolicies breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-helm-charts",
    "section": "Kubernetes",
    "title": "Helm charts",
    "level": "Advanced",
    "summary": "Understand Helm charts in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Helm charts",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Helm charts definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Helm charts in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Helm charts breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-kubectl-debugging-describe-logs-exec",
    "section": "Kubernetes",
    "title": "kubectl debugging (describe, logs, exec)",
    "level": "Advanced",
    "summary": "Understand kubectl debugging (describe, logs, exec) in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind kubectl debugging (describe, logs, exec)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising kubectl debugging (describe, logs, exec) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain kubectl debugging (describe, logs, exec) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to kubectl debugging (describe, logs, exec) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-troubleshooting-crashloopbackoff-imagepullbackoff",
    "section": "Kubernetes",
    "title": "Troubleshooting CrashLoopBackOff & ImagePullBackOff",
    "level": "Advanced",
    "summary": "Understand Troubleshooting CrashLoopBackOff & ImagePullBackOff in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Troubleshooting CrashLoopBackOff & ImagePullBackOff",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising Troubleshooting CrashLoopBackOff & ImagePullBackOff definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Troubleshooting CrashLoopBackOff & ImagePullBackOff in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Troubleshooting CrashLoopBackOff & ImagePullBackOff breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "kubernetes-eks-managed-kubernetes-cluster-operations",
    "section": "Kubernetes",
    "title": "EKS / managed Kubernetes & cluster operations",
    "level": "Advanced",
    "summary": "Understand EKS / managed Kubernetes & cluster operations in Kubernetes: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind EKS / managed Kubernetes & cluster operations",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Kubernetes"
    ],
    "command": "kubectl get pods -n default -o wide",
    "commandNote": "Lists pods in a namespace with node/IP detail.",
    "mistakes": [
      "Memorising EKS / managed Kubernetes & cluster operations definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain EKS / managed Kubernetes & cluster operations in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to EKS / managed Kubernetes & cluster operations breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-aws-global-infrastructure-regions-azs",
    "section": "AWS",
    "title": "AWS global infrastructure (Regions & AZs)",
    "level": "Beginner",
    "summary": "Understand AWS global infrastructure (Regions & AZs) in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind AWS global infrastructure (Regions & AZs)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising AWS global infrastructure (Regions & AZs) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain AWS global infrastructure (Regions & AZs) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to AWS global infrastructure (Regions & AZs) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-iam-users-groups-policies",
    "section": "AWS",
    "title": "IAM users, groups & policies",
    "level": "Beginner",
    "summary": "Understand IAM users, groups & policies in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind IAM users, groups & policies",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising IAM users, groups & policies definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain IAM users, groups & policies in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to IAM users, groups & policies breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-iam-roles-temporary-credentials",
    "section": "AWS",
    "title": "IAM roles & temporary credentials",
    "level": "Beginner",
    "summary": "Understand IAM roles & temporary credentials in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind IAM roles & temporary credentials",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising IAM roles & temporary credentials definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain IAM roles & temporary credentials in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to IAM roles & temporary credentials breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-oidc-federation-for-ci-cd-no-access-keys",
    "section": "AWS",
    "title": "OIDC federation for CI/CD (no access keys)",
    "level": "Beginner",
    "summary": "Pipelines prove identity with a short-lived OIDC token; AWS exchanges it for temporary IAM role credentials, so no long-lived access keys are stored in CI secrets.",
    "keyPoints": [
      "Core idea behind OIDC federation for CI/CD (no access keys)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising OIDC federation for CI/CD (no access keys) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain OIDC federation for CI/CD (no access keys) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to OIDC federation for CI/CD (no access keys) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-vpc-subnets-route-tables",
    "section": "AWS",
    "title": "VPC, subnets & route tables",
    "level": "Beginner",
    "summary": "A VPC is your isolated AWS network; public vs private subnets are decided by whether the route table points to an Internet Gateway.",
    "keyPoints": [
      "Core idea behind VPC, subnets & route tables",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising VPC, subnets & route tables definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain VPC, subnets & route tables in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to VPC, subnets & route tables breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-internet-gateway-nat-gateway-vpc-endpoints",
    "section": "AWS",
    "title": "Internet Gateway, NAT Gateway & VPC endpoints",
    "level": "Beginner",
    "summary": "NAT lets private resources reach out to the internet without inbound access; VPC endpoints keep AWS service traffic private and can avoid NAT cost.",
    "keyPoints": [
      "Core idea behind Internet Gateway, NAT Gateway & VPC endpoints",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising Internet Gateway, NAT Gateway & VPC endpoints definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Internet Gateway, NAT Gateway & VPC endpoints in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Internet Gateway, NAT Gateway & VPC endpoints breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-security-groups-vs-nacls",
    "section": "AWS",
    "title": "Security Groups vs NACLs",
    "level": "Beginner",
    "summary": "Security Groups are stateful, allow-only firewalls at the resource level; NACLs are stateless allow/deny rules at the subnet level, evaluated in number order.",
    "keyPoints": [
      "Core idea behind Security Groups vs NACLs",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising Security Groups vs NACLs definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Security Groups vs NACLs in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Security Groups vs NACLs breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-ec2-instances-amis",
    "section": "AWS",
    "title": "EC2 instances & AMIs",
    "level": "Beginner",
    "summary": "Understand EC2 instances & AMIs in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind EC2 instances & AMIs",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising EC2 instances & AMIs definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain EC2 instances & AMIs in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to EC2 instances & AMIs breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-auto-scaling-groups-asg",
    "section": "AWS",
    "title": "Auto Scaling Groups (ASG)",
    "level": "Beginner",
    "summary": "Understand Auto Scaling Groups (ASG) in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Auto Scaling Groups (ASG)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising Auto Scaling Groups (ASG) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Auto Scaling Groups (ASG) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Auto Scaling Groups (ASG) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-elastic-load-balancing-alb-vs-nlb",
    "section": "AWS",
    "title": "Elastic Load Balancing: ALB vs NLB",
    "level": "Beginner",
    "summary": "ALB works at Layer 7 (HTTP routing, path/host rules); NLB works at Layer 4 (TCP/UDP, very low latency, static IPs).",
    "keyPoints": [
      "Core idea behind Elastic Load Balancing: ALB vs NLB",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising Elastic Load Balancing: ALB vs NLB definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Elastic Load Balancing: ALB vs NLB in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Elastic Load Balancing: ALB vs NLB breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-s3-buckets-storage-classes-lifecycle",
    "section": "AWS",
    "title": "S3 buckets, storage classes & lifecycle",
    "level": "Intermediate",
    "summary": "Understand S3 buckets, storage classes & lifecycle in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind S3 buckets, storage classes & lifecycle",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising S3 buckets, storage classes & lifecycle definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain S3 buckets, storage classes & lifecycle in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to S3 buckets, storage classes & lifecycle breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-ebs-efs-instance-store",
    "section": "AWS",
    "title": "EBS, EFS & instance store",
    "level": "Intermediate",
    "summary": "Understand EBS, EFS & instance store in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind EBS, EFS & instance store",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising EBS, EFS & instance store definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain EBS, EFS & instance store in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to EBS, EFS & instance store breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-rds-aurora-basics",
    "section": "AWS",
    "title": "RDS & Aurora basics",
    "level": "Intermediate",
    "summary": "Understand RDS & Aurora basics in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind RDS & Aurora basics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising RDS & Aurora basics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain RDS & Aurora basics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to RDS & Aurora basics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-dynamodb-basics",
    "section": "AWS",
    "title": "DynamoDB basics",
    "level": "Intermediate",
    "summary": "Understand DynamoDB basics in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind DynamoDB basics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising DynamoDB basics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain DynamoDB basics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to DynamoDB basics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-route-53-dns-routing-policies",
    "section": "AWS",
    "title": "Route 53 & DNS routing policies",
    "level": "Intermediate",
    "summary": "Understand Route 53 & DNS routing policies in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Route 53 & DNS routing policies",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising Route 53 & DNS routing policies definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Route 53 & DNS routing policies in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Route 53 & DNS routing policies breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-cloudfront-cdn-caching",
    "section": "AWS",
    "title": "CloudFront & CDN caching",
    "level": "Intermediate",
    "summary": "Understand CloudFront & CDN caching in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind CloudFront & CDN caching",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising CloudFront & CDN caching definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain CloudFront & CDN caching in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to CloudFront & CDN caching breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-lambda-serverless-basics",
    "section": "AWS",
    "title": "Lambda & serverless basics",
    "level": "Intermediate",
    "summary": "Understand Lambda & serverless basics in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Lambda & serverless basics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising Lambda & serverless basics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Lambda & serverless basics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Lambda & serverless basics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-ecs-fargate",
    "section": "AWS",
    "title": "ECS & Fargate",
    "level": "Intermediate",
    "summary": "Understand ECS & Fargate in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind ECS & Fargate",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising ECS & Fargate definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain ECS & Fargate in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to ECS & Fargate breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-eks-on-aws",
    "section": "AWS",
    "title": "EKS on AWS",
    "level": "Advanced",
    "summary": "Understand EKS on AWS in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind EKS on AWS",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising EKS on AWS definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain EKS on AWS in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to EKS on AWS breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-sqs-sns-eventbridge",
    "section": "AWS",
    "title": "SQS, SNS & EventBridge",
    "level": "Advanced",
    "summary": "Understand SQS, SNS & EventBridge in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind SQS, SNS & EventBridge",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising SQS, SNS & EventBridge definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain SQS, SNS & EventBridge in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to SQS, SNS & EventBridge breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-cloudwatch-metrics-logs-alarms",
    "section": "AWS",
    "title": "CloudWatch metrics, logs & alarms",
    "level": "Advanced",
    "summary": "Understand CloudWatch metrics, logs & alarms in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind CloudWatch metrics, logs & alarms",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising CloudWatch metrics, logs & alarms definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain CloudWatch metrics, logs & alarms in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to CloudWatch metrics, logs & alarms breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-kms-secrets-manager-encryption",
    "section": "AWS",
    "title": "KMS, Secrets Manager & encryption",
    "level": "Advanced",
    "summary": "Understand KMS, Secrets Manager & encryption in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind KMS, Secrets Manager & encryption",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising KMS, Secrets Manager & encryption definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain KMS, Secrets Manager & encryption in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to KMS, Secrets Manager & encryption breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-guardduty-cloudtrail-security-auditing",
    "section": "AWS",
    "title": "GuardDuty, CloudTrail & security auditing",
    "level": "Advanced",
    "summary": "Understand GuardDuty, CloudTrail & security auditing in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind GuardDuty, CloudTrail & security auditing",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising GuardDuty, CloudTrail & security auditing definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain GuardDuty, CloudTrail & security auditing in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to GuardDuty, CloudTrail & security auditing breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aws-well-architected-cost-optimisation-architecture-scenarios",
    "section": "AWS",
    "title": "Well-Architected, cost optimisation & architecture scenarios",
    "level": "Advanced",
    "summary": "Understand Well-Architected, cost optimisation & architecture scenarios in AWS: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Well-Architected, cost optimisation & architecture scenarios",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AWS"
    ],
    "command": "aws sts get-caller-identity",
    "commandNote": "Shows which IAM identity/role you are using.",
    "mistakes": [
      "Memorising Well-Architected, cost optimisation & architecture scenarios definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Well-Architected, cost optimisation & architecture scenarios in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Well-Architected, cost optimisation & architecture scenarios breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-infrastructure-as-code-concepts",
    "section": "Terraform",
    "title": "Infrastructure as Code concepts",
    "level": "Beginner",
    "summary": "Understand Infrastructure as Code concepts in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Infrastructure as Code concepts",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Infrastructure as Code concepts definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Infrastructure as Code concepts in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Infrastructure as Code concepts breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-terraform-init-plan-apply-destroy",
    "section": "Terraform",
    "title": "Terraform init, plan, apply, destroy",
    "level": "Beginner",
    "summary": "Understand Terraform init, plan, apply, destroy in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Terraform init, plan, apply, destroy",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Terraform init, plan, apply, destroy definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Terraform init, plan, apply, destroy in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Terraform init, plan, apply, destroy breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-providers-resources",
    "section": "Terraform",
    "title": "Providers & resources",
    "level": "Beginner",
    "summary": "Understand Providers & resources in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Providers & resources",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Providers & resources definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Providers & resources in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Providers & resources breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-variables-outputs-locals",
    "section": "Terraform",
    "title": "Variables, outputs & locals",
    "level": "Beginner",
    "summary": "Understand Variables, outputs & locals in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Variables, outputs & locals",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Variables, outputs & locals definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Variables, outputs & locals in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Variables, outputs & locals breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-state-file-remote-backends-s3-dynamodb-lock",
    "section": "Terraform",
    "title": "State file & remote backends (S3 + DynamoDB lock)",
    "level": "Beginner",
    "summary": "Understand State file & remote backends (S3 + DynamoDB lock) in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind State file & remote backends (S3 + DynamoDB lock)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising State file & remote backends (S3 + DynamoDB lock) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain State file & remote backends (S3 + DynamoDB lock) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to State file & remote backends (S3 + DynamoDB lock) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-modules-reusability",
    "section": "Terraform",
    "title": "Modules & reusability",
    "level": "Beginner",
    "summary": "Understand Modules & reusability in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Modules & reusability",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Modules & reusability definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Modules & reusability in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Modules & reusability breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-data-sources",
    "section": "Terraform",
    "title": "Data sources",
    "level": "Beginner",
    "summary": "Understand Data sources in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Data sources",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Data sources definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Data sources in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Data sources breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-workspaces-environments",
    "section": "Terraform",
    "title": "Workspaces & environments",
    "level": "Intermediate",
    "summary": "Understand Workspaces & environments in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Workspaces & environments",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Workspaces & environments definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Workspaces & environments in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Workspaces & environments breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-provisioners-null-resource-and-why-to-avoid-them",
    "section": "Terraform",
    "title": "Provisioners & null_resource (and why to avoid them)",
    "level": "Intermediate",
    "summary": "Understand Provisioners & null_resource (and why to avoid them) in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Provisioners & null_resource (and why to avoid them)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Provisioners & null_resource (and why to avoid them) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Provisioners & null_resource (and why to avoid them) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Provisioners & null_resource (and why to avoid them) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-importing-existing-resources",
    "section": "Terraform",
    "title": "Importing existing resources",
    "level": "Intermediate",
    "summary": "Understand Importing existing resources in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Importing existing resources",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Importing existing resources definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Importing existing resources in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Importing existing resources breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-drift-detection-refresh",
    "section": "Terraform",
    "title": "Drift detection & refresh",
    "level": "Intermediate",
    "summary": "Understand Drift detection & refresh in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Drift detection & refresh",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Drift detection & refresh definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Drift detection & refresh in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Drift detection & refresh breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-terraform-fmt-validate-tflint",
    "section": "Terraform",
    "title": "Terraform fmt, validate & tflint",
    "level": "Intermediate",
    "summary": "Understand Terraform fmt, validate & tflint in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Terraform fmt, validate & tflint",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Terraform fmt, validate & tflint definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Terraform fmt, validate & tflint in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Terraform fmt, validate & tflint breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-secrets-handling-in-terraform",
    "section": "Terraform",
    "title": "Secrets handling in Terraform",
    "level": "Advanced",
    "summary": "Understand Secrets handling in Terraform in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Secrets handling in Terraform",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Secrets handling in Terraform definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Secrets handling in Terraform in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Secrets handling in Terraform breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-ci-cd-for-terraform-plan-on-pr-apply-on-merge",
    "section": "Terraform",
    "title": "CI/CD for Terraform (plan on PR, apply on merge)",
    "level": "Advanced",
    "summary": "Understand CI/CD for Terraform (plan on PR, apply on merge) in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind CI/CD for Terraform (plan on PR, apply on merge)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising CI/CD for Terraform (plan on PR, apply on merge) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain CI/CD for Terraform (plan on PR, apply on merge) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to CI/CD for Terraform (plan on PR, apply on merge) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-policy-as-code-sentinel-opa-checkov",
    "section": "Terraform",
    "title": "Policy as code (Sentinel / OPA / Checkov)",
    "level": "Advanced",
    "summary": "Understand Policy as code (Sentinel / OPA / Checkov) in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Policy as code (Sentinel / OPA / Checkov)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Policy as code (Sentinel / OPA / Checkov) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Policy as code (Sentinel / OPA / Checkov) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Policy as code (Sentinel / OPA / Checkov) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "terraform-terraform-best-practices-large-scale-structure",
    "section": "Terraform",
    "title": "Terraform best practices & large-scale structure",
    "level": "Advanced",
    "summary": "Understand Terraform best practices & large-scale structure in Terraform: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Terraform best practices & large-scale structure",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Terraform"
    ],
    "command": "terraform plan -out=tfplan",
    "commandNote": "Previews changes and saves the plan to a file.",
    "mistakes": [
      "Memorising Terraform best practices & large-scale structure definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Terraform best practices & large-scale structure in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Terraform best practices & large-scale structure breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-ci-vs-continuous-delivery-vs-continuous-deployment",
    "section": "CI/CD",
    "title": "CI vs Continuous Delivery vs Continuous Deployment",
    "level": "Beginner",
    "summary": "CI tests automatically; Delivery keeps code ready for production with human approval; Deployment releases to production automatically.",
    "keyPoints": [
      "Core idea behind CI vs Continuous Delivery vs Continuous Deployment",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising CI vs Continuous Delivery vs Continuous Deployment definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain CI vs Continuous Delivery vs Continuous Deployment in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to CI vs Continuous Delivery vs Continuous Deployment breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-pipeline-stages-build-test-scan-deploy",
    "section": "CI/CD",
    "title": "Pipeline stages: build, test, scan, deploy",
    "level": "Beginner",
    "summary": "Understand Pipeline stages: build, test, scan, deploy in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Pipeline stages: build, test, scan, deploy",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Pipeline stages: build, test, scan, deploy definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Pipeline stages: build, test, scan, deploy in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Pipeline stages: build, test, scan, deploy breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-github-actions-workflows-jobs",
    "section": "CI/CD",
    "title": "GitHub Actions workflows & jobs",
    "level": "Beginner",
    "summary": "Understand GitHub Actions workflows & jobs in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind GitHub Actions workflows & jobs",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising GitHub Actions workflows & jobs definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain GitHub Actions workflows & jobs in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to GitHub Actions workflows & jobs breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-gitlab-ci-jenkins-pipelines",
    "section": "CI/CD",
    "title": "GitLab CI / Jenkins pipelines",
    "level": "Beginner",
    "summary": "Understand GitLab CI / Jenkins pipelines in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind GitLab CI / Jenkins pipelines",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising GitLab CI / Jenkins pipelines definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain GitLab CI / Jenkins pipelines in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to GitLab CI / Jenkins pipelines breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-build-caching-artifacts",
    "section": "CI/CD",
    "title": "Build caching & artifacts",
    "level": "Beginner",
    "summary": "Understand Build caching & artifacts in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Build caching & artifacts",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Build caching & artifacts definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Build caching & artifacts in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Build caching & artifacts breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-unit-integration-smoke-tests-in-pipelines",
    "section": "CI/CD",
    "title": "Unit, integration & smoke tests in pipelines",
    "level": "Beginner",
    "summary": "Understand Unit, integration & smoke tests in pipelines in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Unit, integration & smoke tests in pipelines",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Unit, integration & smoke tests in pipelines definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Unit, integration & smoke tests in pipelines in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Unit, integration & smoke tests in pipelines breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-sast-sca-container-image-scanning",
    "section": "CI/CD",
    "title": "SAST, SCA & container image scanning",
    "level": "Beginner",
    "summary": "Understand SAST, SCA & container image scanning in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind SAST, SCA & container image scanning",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising SAST, SCA & container image scanning definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain SAST, SCA & container image scanning in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to SAST, SCA & container image scanning breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-secrets-management-in-ci-cd",
    "section": "CI/CD",
    "title": "Secrets management in CI/CD",
    "level": "Intermediate",
    "summary": "Understand Secrets management in CI/CD in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Secrets management in CI/CD",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Secrets management in CI/CD definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Secrets management in CI/CD in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Secrets management in CI/CD breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-oidc-authentication-from-pipelines-to-aws",
    "section": "CI/CD",
    "title": "OIDC authentication from pipelines to AWS",
    "level": "Intermediate",
    "summary": "Understand OIDC authentication from pipelines to AWS in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind OIDC authentication from pipelines to AWS",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising OIDC authentication from pipelines to AWS definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain OIDC authentication from pipelines to AWS in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to OIDC authentication from pipelines to AWS breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-blue-green-deployments",
    "section": "CI/CD",
    "title": "Blue-green deployments",
    "level": "Intermediate",
    "summary": "Understand Blue-green deployments in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Blue-green deployments",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Blue-green deployments definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Blue-green deployments in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Blue-green deployments breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-canary-releases",
    "section": "CI/CD",
    "title": "Canary releases",
    "level": "Intermediate",
    "summary": "Understand Canary releases in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Canary releases",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Canary releases definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Canary releases in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Canary releases breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-rolling-deployments-feature-flags",
    "section": "CI/CD",
    "title": "Rolling deployments & feature flags",
    "level": "Intermediate",
    "summary": "Understand Rolling deployments & feature flags in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Rolling deployments & feature flags",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Rolling deployments & feature flags definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Rolling deployments & feature flags in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Rolling deployments & feature flags breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-rollback-strategies",
    "section": "CI/CD",
    "title": "Rollback strategies",
    "level": "Advanced",
    "summary": "Understand Rollback strategies in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Rollback strategies",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Rollback strategies definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Rollback strategies in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Rollback strategies breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-gitops-with-argo-cd-flux",
    "section": "CI/CD",
    "title": "GitOps with Argo CD / Flux",
    "level": "Advanced",
    "summary": "Understand GitOps with Argo CD / Flux in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind GitOps with Argo CD / Flux",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising GitOps with Argo CD / Flux definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain GitOps with Argo CD / Flux in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to GitOps with Argo CD / Flux breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-deployment-approvals-environments",
    "section": "CI/CD",
    "title": "Deployment approvals & environments",
    "level": "Advanced",
    "summary": "Understand Deployment approvals & environments in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Deployment approvals & environments",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Deployment approvals & environments definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Deployment approvals & environments in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Deployment approvals & environments breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "ci-cd-pipeline-observability-dora-metrics",
    "section": "CI/CD",
    "title": "Pipeline observability & DORA metrics",
    "level": "Advanced",
    "summary": "Understand Pipeline observability & DORA metrics in CI/CD: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Pipeline observability & DORA metrics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of CI/CD"
    ],
    "command": "git push origin main  # triggers the pipeline",
    "commandNote": "A push triggers build, test, scan and deploy stages.",
    "mistakes": [
      "Memorising Pipeline observability & DORA metrics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Pipeline observability & DORA metrics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Pipeline observability & DORA metrics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-metrics-logs-traces-three-pillars",
    "section": "Monitoring",
    "title": "Metrics, logs & traces (three pillars)",
    "level": "Beginner",
    "summary": "Understand Metrics, logs & traces (three pillars) in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Metrics, logs & traces (three pillars)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Metrics, logs & traces (three pillars) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Metrics, logs & traces (three pillars) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Metrics, logs & traces (three pillars) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-prometheus-architecture-exporters",
    "section": "Monitoring",
    "title": "Prometheus architecture & exporters",
    "level": "Beginner",
    "summary": "Understand Prometheus architecture & exporters in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Prometheus architecture & exporters",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Prometheus architecture & exporters definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Prometheus architecture & exporters in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Prometheus architecture & exporters breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-promql-basics",
    "section": "Monitoring",
    "title": "PromQL basics",
    "level": "Beginner",
    "summary": "Understand PromQL basics in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind PromQL basics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising PromQL basics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain PromQL basics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to PromQL basics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-grafana-dashboards-panels",
    "section": "Monitoring",
    "title": "Grafana dashboards & panels",
    "level": "Beginner",
    "summary": "Understand Grafana dashboards & panels in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Grafana dashboards & panels",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Grafana dashboards & panels definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Grafana dashboards & panels in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Grafana dashboards & panels breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-alertmanager-alert-routing",
    "section": "Monitoring",
    "title": "Alertmanager & alert routing",
    "level": "Beginner",
    "summary": "Understand Alertmanager & alert routing in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Alertmanager & alert routing",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Alertmanager & alert routing definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Alertmanager & alert routing in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Alertmanager & alert routing breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-log-aggregation-elk-loki-cloudwatch-logs",
    "section": "Monitoring",
    "title": "Log aggregation (ELK / Loki / CloudWatch Logs)",
    "level": "Beginner",
    "summary": "Understand Log aggregation (ELK / Loki / CloudWatch Logs) in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Log aggregation (ELK / Loki / CloudWatch Logs)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Log aggregation (ELK / Loki / CloudWatch Logs) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Log aggregation (ELK / Loki / CloudWatch Logs) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Log aggregation (ELK / Loki / CloudWatch Logs) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-distributed-tracing-opentelemetry",
    "section": "Monitoring",
    "title": "Distributed tracing & OpenTelemetry",
    "level": "Beginner",
    "summary": "Understand Distributed tracing & OpenTelemetry in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Distributed tracing & OpenTelemetry",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Distributed tracing & OpenTelemetry definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Distributed tracing & OpenTelemetry in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Distributed tracing & OpenTelemetry breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-sli-based-dashboards",
    "section": "Monitoring",
    "title": "SLI-based dashboards",
    "level": "Intermediate",
    "summary": "Understand SLI-based dashboards in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind SLI-based dashboards",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising SLI-based dashboards definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain SLI-based dashboards in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to SLI-based dashboards breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-red-use-methods",
    "section": "Monitoring",
    "title": "RED & USE methods",
    "level": "Intermediate",
    "summary": "Understand RED & USE methods in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind RED & USE methods",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising RED & USE methods definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain RED & USE methods in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to RED & USE methods breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-synthetic-monitoring-uptime-checks",
    "section": "Monitoring",
    "title": "Synthetic monitoring & uptime checks",
    "level": "Intermediate",
    "summary": "Understand Synthetic monitoring & uptime checks in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Synthetic monitoring & uptime checks",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Synthetic monitoring & uptime checks definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Synthetic monitoring & uptime checks in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Synthetic monitoring & uptime checks breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-apm-tools-appdynamics-datadog-new-relic",
    "section": "Monitoring",
    "title": "APM tools (AppDynamics, Datadog, New Relic)",
    "level": "Intermediate",
    "summary": "Understand APM tools (AppDynamics, Datadog, New Relic) in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind APM tools (AppDynamics, Datadog, New Relic)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising APM tools (AppDynamics, Datadog, New Relic) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain APM tools (AppDynamics, Datadog, New Relic) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to APM tools (AppDynamics, Datadog, New Relic) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-splunk-log-analysis-in-production-support",
    "section": "Monitoring",
    "title": "Splunk & log analysis in production support",
    "level": "Intermediate",
    "summary": "Understand Splunk & log analysis in production support in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Splunk & log analysis in production support",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Splunk & log analysis in production support definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Splunk & log analysis in production support in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Splunk & log analysis in production support breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-alert-fatigue-actionable-alerts",
    "section": "Monitoring",
    "title": "Alert fatigue & actionable alerts",
    "level": "Advanced",
    "summary": "Understand Alert fatigue & actionable alerts in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Alert fatigue & actionable alerts",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Alert fatigue & actionable alerts definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Alert fatigue & actionable alerts in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Alert fatigue & actionable alerts breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-incident-dashboards-runbooks",
    "section": "Monitoring",
    "title": "Incident dashboards & runbooks",
    "level": "Advanced",
    "summary": "Understand Incident dashboards & runbooks in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Incident dashboards & runbooks",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Incident dashboards & runbooks definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Incident dashboards & runbooks in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Incident dashboards & runbooks breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-cost-of-observability-cardinality",
    "section": "Monitoring",
    "title": "Cost of observability & cardinality",
    "level": "Advanced",
    "summary": "Understand Cost of observability & cardinality in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Cost of observability & cardinality",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Cost of observability & cardinality definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Cost of observability & cardinality in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Cost of observability & cardinality breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "monitoring-observability-best-practices",
    "section": "Monitoring",
    "title": "Observability best practices",
    "level": "Advanced",
    "summary": "Understand Observability best practices in Monitoring: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Observability best practices",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of Monitoring"
    ],
    "command": "rate(http_requests_total[5m])",
    "commandNote": "PromQL: per-second request rate over 5 minutes.",
    "mistakes": [
      "Memorising Observability best practices definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Observability best practices in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Observability best practices breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-sre-principles-error-budgets",
    "section": "SRE",
    "title": "SRE principles & error budgets",
    "level": "Beginner",
    "summary": "Understand SRE principles & error budgets in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind SRE principles & error budgets",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising SRE principles & error budgets definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain SRE principles & error budgets in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to SRE principles & error budgets breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-sli-slo-sla",
    "section": "SRE",
    "title": "SLI, SLO & SLA",
    "level": "Beginner",
    "summary": "Understand SLI, SLO & SLA in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind SLI, SLO & SLA",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising SLI, SLO & SLA definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain SLI, SLO & SLA in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to SLI, SLO & SLA breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-reliability-vs-feature-velocity",
    "section": "SRE",
    "title": "Reliability vs feature velocity",
    "level": "Beginner",
    "summary": "Understand Reliability vs feature velocity in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Reliability vs feature velocity",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Reliability vs feature velocity definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Reliability vs feature velocity in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Reliability vs feature velocity breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-incident-management-on-call",
    "section": "SRE",
    "title": "Incident management & on-call",
    "level": "Beginner",
    "summary": "Understand Incident management & on-call in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Incident management & on-call",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Incident management & on-call definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Incident management & on-call in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Incident management & on-call breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-postmortems-blameless",
    "section": "SRE",
    "title": "Postmortems (blameless)",
    "level": "Beginner",
    "summary": "Understand Postmortems (blameless) in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Postmortems (blameless)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Postmortems (blameless) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Postmortems (blameless) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Postmortems (blameless) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-toil-reduction-automation",
    "section": "SRE",
    "title": "Toil reduction & automation",
    "level": "Beginner",
    "summary": "Understand Toil reduction & automation in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Toil reduction & automation",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Toil reduction & automation definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Toil reduction & automation in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Toil reduction & automation breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-capacity-planning",
    "section": "SRE",
    "title": "Capacity planning",
    "level": "Intermediate",
    "summary": "Understand Capacity planning in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Capacity planning",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Capacity planning definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Capacity planning in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Capacity planning breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-load-testing-performance",
    "section": "SRE",
    "title": "Load testing & performance",
    "level": "Intermediate",
    "summary": "Understand Load testing & performance in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Load testing & performance",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Load testing & performance definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Load testing & performance in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Load testing & performance breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-chaos-engineering-basics",
    "section": "SRE",
    "title": "Chaos engineering basics",
    "level": "Intermediate",
    "summary": "Understand Chaos engineering basics in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Chaos engineering basics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Chaos engineering basics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Chaos engineering basics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Chaos engineering basics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-circuit-breakers-retries-with-backoff",
    "section": "SRE",
    "title": "Circuit breakers & retries with backoff",
    "level": "Intermediate",
    "summary": "Understand Circuit breakers & retries with backoff in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Circuit breakers & retries with backoff",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Circuit breakers & retries with backoff definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Circuit breakers & retries with backoff in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Circuit breakers & retries with backoff breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-rate-limiting-throttling",
    "section": "SRE",
    "title": "Rate limiting & throttling",
    "level": "Intermediate",
    "summary": "Understand Rate limiting & throttling in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Rate limiting & throttling",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Rate limiting & throttling definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Rate limiting & throttling in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Rate limiting & throttling breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-disaster-recovery-rpo-rto",
    "section": "SRE",
    "title": "Disaster recovery (RPO / RTO)",
    "level": "Intermediate",
    "summary": "Understand Disaster recovery (RPO / RTO) in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Disaster recovery (RPO / RTO)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Disaster recovery (RPO / RTO) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Disaster recovery (RPO / RTO) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Disaster recovery (RPO / RTO) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-high-availability-design-patterns",
    "section": "SRE",
    "title": "High availability design patterns",
    "level": "Advanced",
    "summary": "Understand High availability design patterns in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind High availability design patterns",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising High availability design patterns definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain High availability design patterns in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to High availability design patterns breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-burn-rate-alerts-multi-window-alerting",
    "section": "SRE",
    "title": "Burn-rate alerts & multi-window alerting",
    "level": "Advanced",
    "summary": "Understand Burn-rate alerts & multi-window alerting in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Burn-rate alerts & multi-window alerting",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Burn-rate alerts & multi-window alerting definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Burn-rate alerts & multi-window alerting in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Burn-rate alerts & multi-window alerting breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "sre-production-readiness-reviews",
    "section": "SRE",
    "title": "Production readiness reviews",
    "level": "Advanced",
    "summary": "Understand Production readiness reviews in SRE: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Production readiness reviews",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of SRE"
    ],
    "command": "# Track SLO burn rate; alert before the error budget is gone",
    "commandNote": "Alert on burn rate, not just raw error count.",
    "mistakes": [
      "Memorising Production readiness reviews definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Production readiness reviews in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Production readiness reviews breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-aiops-concepts-use-cases",
    "section": "AIOps & GenAI",
    "title": "AIOps concepts & use cases",
    "level": "Beginner",
    "summary": "Understand AIOps concepts & use cases in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind AIOps concepts & use cases",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising AIOps concepts & use cases definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain AIOps concepts & use cases in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to AIOps concepts & use cases breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-ai-assisted-log-analysis-incident-summarisation",
    "section": "AIOps & GenAI",
    "title": "AI-assisted log analysis & incident summarisation",
    "level": "Beginner",
    "summary": "Understand AI-assisted log analysis & incident summarisation in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind AI-assisted log analysis & incident summarisation",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising AI-assisted log analysis & incident summarisation definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain AI-assisted log analysis & incident summarisation in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to AI-assisted log analysis & incident summarisation breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-alert-correlation-noise-reduction",
    "section": "AIOps & GenAI",
    "title": "Alert correlation & noise reduction",
    "level": "Beginner",
    "summary": "Understand Alert correlation & noise reduction in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Alert correlation & noise reduction",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising Alert correlation & noise reduction definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Alert correlation & noise reduction in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Alert correlation & noise reduction breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-anomaly-detection-in-metrics",
    "section": "AIOps & GenAI",
    "title": "Anomaly detection in metrics",
    "level": "Beginner",
    "summary": "Understand Anomaly detection in metrics in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Anomaly detection in metrics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising Anomaly detection in metrics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Anomaly detection in metrics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Anomaly detection in metrics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-llm-basics-for-engineers",
    "section": "AIOps & GenAI",
    "title": "LLM basics for engineers",
    "level": "Beginner",
    "summary": "Understand LLM basics for engineers in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind LLM basics for engineers",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising LLM basics for engineers definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain LLM basics for engineers in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to LLM basics for engineers breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-prompt-engineering-for-operations",
    "section": "AIOps & GenAI",
    "title": "Prompt engineering for operations",
    "level": "Beginner",
    "summary": "Understand Prompt engineering for operations in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Prompt engineering for operations",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising Prompt engineering for operations definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Prompt engineering for operations in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Prompt engineering for operations breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-rag-architecture-retrieval-augmented-generation",
    "section": "AIOps & GenAI",
    "title": "RAG architecture (retrieval-augmented generation)",
    "level": "Beginner",
    "summary": "Understand RAG architecture (retrieval-augmented generation) in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind RAG architecture (retrieval-augmented generation)",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising RAG architecture (retrieval-augmented generation) definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain RAG architecture (retrieval-augmented generation) in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to RAG architecture (retrieval-augmented generation) breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-embeddings-vector-databases",
    "section": "AIOps & GenAI",
    "title": "Embeddings & vector databases",
    "level": "Intermediate",
    "summary": "Understand Embeddings & vector databases in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Embeddings & vector databases",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising Embeddings & vector databases definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Embeddings & vector databases in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Embeddings & vector databases breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-langchain-llm-application-frameworks",
    "section": "AIOps & GenAI",
    "title": "LangChain & LLM application frameworks",
    "level": "Intermediate",
    "summary": "Understand LangChain & LLM application frameworks in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind LangChain & LLM application frameworks",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising LangChain & LLM application frameworks definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain LangChain & LLM application frameworks in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to LangChain & LLM application frameworks breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-ai-agents-tool-use",
    "section": "AIOps & GenAI",
    "title": "AI agents & tool use",
    "level": "Intermediate",
    "summary": "Understand AI agents & tool use in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind AI agents & tool use",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising AI agents & tool use definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain AI agents & tool use in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to AI agents & tool use breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-llm-observability-tracing-evals",
    "section": "AIOps & GenAI",
    "title": "LLM observability, tracing & evals",
    "level": "Intermediate",
    "summary": "Understand LLM observability, tracing & evals in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind LLM observability, tracing & evals",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising LLM observability, tracing & evals definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain LLM observability, tracing & evals in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to LLM observability, tracing & evals breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-prompt-injection-llm-security",
    "section": "AIOps & GenAI",
    "title": "Prompt injection & LLM security",
    "level": "Intermediate",
    "summary": "Understand Prompt injection & LLM security in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Prompt injection & LLM security",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising Prompt injection & LLM security definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Prompt injection & LLM security in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Prompt injection & LLM security breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-mlops-vs-llmops-basics",
    "section": "AIOps & GenAI",
    "title": "MLOps vs LLMOps basics",
    "level": "Advanced",
    "summary": "Understand MLOps vs LLMOps basics in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind MLOps vs LLMOps basics",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising MLOps vs LLMOps basics definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain MLOps vs LLMOps basics in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to MLOps vs LLMOps basics breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-fine-tuning-vs-rag-when-to-use-which",
    "section": "AIOps & GenAI",
    "title": "Fine-tuning vs RAG: when to use which",
    "level": "Advanced",
    "summary": "Understand Fine-tuning vs RAG: when to use which in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Fine-tuning vs RAG: when to use which",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising Fine-tuning vs RAG: when to use which definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Fine-tuning vs RAG: when to use which in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Fine-tuning vs RAG: when to use which breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-ai-in-ci-cd-pipelines",
    "section": "AIOps & GenAI",
    "title": "AI in CI/CD pipelines",
    "level": "Advanced",
    "summary": "Understand AI in CI/CD pipelines in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind AI in CI/CD pipelines",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising AI in CI/CD pipelines definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain AI in CI/CD pipelines in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to AI in CI/CD pipelines breaks in production. What do you check first, in what order, and how do you verify the fix?"
  },
  {
    "id": "aiops-genai-responsible-ai-cost-latency-trade-offs",
    "section": "AIOps & GenAI",
    "title": "Responsible AI, cost & latency trade-offs",
    "level": "Advanced",
    "summary": "Understand Responsible AI, cost & latency trade-offs in AIOps & GenAI: what it is, when to use it in production, common failure modes, and how to explain it clearly in an interview.",
    "keyPoints": [
      "Core idea behind Responsible AI, cost & latency trade-offs",
      "When to use it \u2014 and when not to",
      "Common mistakes and failure modes",
      "How it connects to the rest of AIOps & GenAI"
    ],
    "command": "# Summarise these logs, group by root cause, suggest next checks",
    "commandNote": "A structured prompt for AI-assisted triage.",
    "mistakes": [
      "Memorising Responsible AI, cost & latency trade-offs definitions without a hands-on example",
      "Skipping the failure/troubleshooting side interviewers ask about"
    ],
    "interview": "Explain Responsible AI, cost & latency trade-offs in 30 seconds: start with the problem it solves, give one concrete production example, then one trade-off or failure mode.",
    "scenario": "Scenario: something related to Responsible AI, cost & latency trade-offs breaks in production. What do you check first, in what order, and how do you verify the fix?"
  }
];

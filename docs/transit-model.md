# Transit Model

## Branch topology

Each pull request contributes a directed connection from its base branch to its head branch. Branch names are classified into the existing Main, Development, Feature, Release, Hotfix, and Other transit lines.

- Open pull requests draw a fork from the base line to the head line with a moving work pulse.
- Merged pull requests retain the fork and draw a green return route into the base line.
- Closed, unmerged pull requests keep a subdued historical fork and do not show a return route.
- Pull requests whose head and base resolve to the same category remain represented by their train and event; a cross-line curve would not communicate additional topology.

The model uses the `head.ref`, `base.ref`, and merge state already returned by GitHub's pull-request listing. It does not add API requests or attempt to reconstruct the complete Git commit DAG.

Branches map to lines: main, feature, development, release, hotfix, and other.

Pull requests map to trains. Open pull requests move through review and checks. Merged pull requests arrive at the merge station. Releases and deployments become terminal trains when data is available.

Commits become activity events rather than separate trains. Review and check state changes influence train status: approved, moving, blocked, failed, merged, released, or deployed.

Stations are stable: Start, Development, Pull Request, Review, Checks, Merge, Release, and Deploy.

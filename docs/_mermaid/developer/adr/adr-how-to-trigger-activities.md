```mermaid
flowchart TD
    U(User) -->|Press Star on UI| A(A: repository - follow C by incident)
    A ~~~ B(B: follow A)
    B ~~~ C(C: follow B)
    C ~~~ A
```

# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: july15.spec.ts >> Basic Test
- Location: tests\july15.spec.ts:2:5

# Error details

```
Tearing down "context" exceeded the test timeout of 30000ms.
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - navigation [ref=e3]:
    - heading [level=3] [ref=e5]:
      - link "QA Practice" [ref=e6] [cursor=pointer]:
        - /url: /
    - list [ref=e7]:
      - listitem [ref=e8]:
        - link "Ecommerce - Login, Add to Cart, Submit order, Logout" [ref=e9] [cursor=pointer]:
          - /url: /auth_ecommerce
      - listitem [ref=e10]:
        - link "Spot the BUGS CHALLENGE" [ref=e11] [cursor=pointer]:
          - /url: /bugs-form
      - listitem [ref=e12]:
        - link "GraphQL Testing" [ref=e13] [cursor=pointer]:
          - /url: /graphql-testing
      - listitem [ref=e14]:
        - link "API Testing" [ref=e15] [cursor=pointer]:
          - /url: /api-testing
      - listitem [ref=e16]:
        - link "Products List - Shop" [ref=e17] [cursor=pointer]:
          - /url: /products_list
      - listitem [ref=e18]:
        - link "Intercept API Request" [ref=e19] [cursor=pointer]:
          - /url: /fetch-api
      - listitem [ref=e20]:
        - link "Visual Testing - GIF Page" [ref=e21] [cursor=pointer]:
          - /url: /visual
      - listitem [ref=e22]:
        - link "Forms" [ref=e23] [cursor=pointer]:
          - /url: "#homeSubmenu"
      - listitem [ref=e24]:
        - link "Buttons" [ref=e25] [cursor=pointer]:
          - /url: "#pageSubmenu"
      - listitem [ref=e26]:
        - link "New Tab / Window" [ref=e27] [cursor=pointer]:
          - /url: "#browserSubmenu"
      - listitem [ref=e28]:
        - link "Actions" [ref=e29] [cursor=pointer]:
          - /url: "#actionsSubmenu"
      - listitem [ref=e30]:
        - link "Dropdowns" [ref=e31] [cursor=pointer]:
          - /url: /dropdowns
      - listitem [ref=e32]:
        - link "Iframes" [ref=e33] [cursor=pointer]:
          - /url: /iframe
      - listitem [ref=e34]:
        - link "Alerts" [ref=e35] [cursor=pointer]:
          - /url: /alerts
      - listitem [ref=e36]:
        - link "File Upload" [ref=e37] [cursor=pointer]:
          - /url: /file-upload
      - listitem [ref=e38]:
        - link "Tables" [ref=e39] [cursor=pointer]:
          - /url: /web-table
      - listitem [ref=e40]:
        - link "Date Pickers" [ref=e41] [cursor=pointer]:
          - /url: /calendar
      - listitem [ref=e42]:
        - link "Loader" [ref=e43] [cursor=pointer]:
          - /url: /loader
      - listitem [ref=e44]:
        - link "Pagination" [ref=e45] [cursor=pointer]:
          - /url: /pagination
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "RV - Website" [ref=e48] [cursor=pointer]:
          - /url: https://razvanvancea.ro/
      - listitem [ref=e49]:
        - link "Let's connect - LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/razvanvancea/
      - listitem [ref=e51]:
        - link "Learn with RV - YouTube" [ref=e52] [cursor=pointer]:
          - /url: https://youtube.com/learnwithrv
  - generic [ref=e53]:
    - navigation [ref=e54]:
      - generic [ref=e55]:
        - button [ref=e56] [cursor=pointer]
        - list [ref=e61]:
          - listitem [ref=e62]:
            - link "Home" [ref=e63] [cursor=pointer]:
              - /url: /
          - listitem [ref=e64]:
            - link "Contact" [ref=e65] [cursor=pointer]:
              - /url: /contact-us
          - listitem [ref=e66]:
            - link "Log Out" [ref=e67] [cursor=pointer]:
              - /url: auth_ecommerce.html
    - generic [ref=e68]:
      - generic [ref=e69]:
        - heading "SHOPPING CART" [level=2] [ref=e70]
        - generic [ref=e71]:
          - generic [ref=e72]: ITEM
          - generic [ref=e73]: PRICE
          - generic [ref=e74]: QUANTITY
        - generic [ref=e75]:
          - strong [ref=e76]: Total
          - text: $0
        - button "PROCEED TO CHECKOUT" [ref=e77] [cursor=pointer]
      - generic [ref=e79]:
        - generic [ref=e80]:
          - generic [ref=e81]: Apple iPhone 12, 128GB, Black
          - generic [ref=e83]:
            - generic [ref=e84]: $905.99
            - button "ADD TO CART" [ref=e85] [cursor=pointer]
        - generic [ref=e86]:
          - generic [ref=e87]: Huawei Mate 20 Lite, 64GB, Black
          - generic [ref=e89]:
            - generic [ref=e90]: $236.12
            - button "ADD TO CART" [ref=e91] [cursor=pointer]
        - generic [ref=e92]:
          - generic [ref=e93]: Samsung Galaxy A32, 128GB, White
          - generic [ref=e95]:
            - generic [ref=e96]: $286.99
            - button "ADD TO CART" [ref=e97] [cursor=pointer]
        - generic [ref=e98]:
          - generic [ref=e99]: Apple iPhone 13, 128GB, Blue
          - generic [ref=e101]:
            - generic [ref=e102]: $918.99
            - button "ADD TO CART" [ref=e103] [cursor=pointer]
        - generic [ref=e104]:
          - generic [ref=e105]: Nokia 105, Black
          - generic [ref=e107]:
            - generic [ref=e108]: $19.99
            - button "ADD TO CART" [ref=e109] [cursor=pointer]
```
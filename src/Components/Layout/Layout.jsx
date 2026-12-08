import styled from "styled-components";

// will center the page content and also limits how wide it will expand
const Page = styled.div`
    max-width: 1100px;
    margin: 0 auto;
    padding: 32px 16px;
    display: flex;
    flex-direction: column;
    gap: 32px;
`;

function Layout({ children }) {
    // will render the component that was placed inside Layout
    return <Page>{ children }</Page>
}

export default Layout;
import reactToWebComponent from '@r2wc/react-to-web-component'
import App from './App'
import './index.css'

// Define the custom element
const DemoWebComponent = reactToWebComponent(App)

// Register the custom element
customElements.define('demo-web-component', DemoWebComponent)

export default DemoWebComponent

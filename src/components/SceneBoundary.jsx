import { Component } from 'react';

// If WebGL is unavailable or the 3D scene throws, render nothing so the text content still shows.
export default class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn('3D scene disabled:', error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

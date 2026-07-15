# 1. Vite로 React 프로젝트 생성

## 오늘의 목표

리액트 프로젝트를 만들고, 기본 실행 화면을 확인한 뒤, 앞으로 사용할 폴더 구조를 준비한다.

이번 단계에서 중요한 것은 기능 구현이 아니라 **React 프로젝트가 어떤 구조로 시작되는지 이해하는 것**이다.

## 프로젝트 생성

```shell

npm create vite@latest . -- --template react
```

현재 폴더에 Vite 기반 React 프로젝트를 생성한다.

`.`은 새 폴더를 만들지 않고 현재 폴더에 프로젝트를 만들겠다는 뜻이다.

## 패키지 설치

```shell

npm install
```

`package.json`에 적힌 라이브러리들을 설치한다.

설치가 끝나면 `node_modules` 폴더와 `package-lock.json` 파일이 생긴다.

## 개발 서버 실행

```shell

npm run dev
```

개발 서버를 실행한다.

터미널에 표시되는 주소를 브라우저에서 열면 React 앱을 확인할 수 있다.

예시:

```text
http://localhost:5173
```

## 기본 폴더 구조

```text
src/
  components/
    Header.jsx
    Sidebar.jsx
  pages/
    Dashboard.jsx
  App.jsx
  main.jsx
```

## 폴더 역할

### `src/main.jsx`

React 앱의 시작점이다.

브라우저의 `#root` 영역에 `App` 컴포넌트를 연결한다.

처음에는 자주 수정하지 않는다.

### `src/App.jsx`

앱의 가장 큰 컴포넌트이다.

앞으로 `Header`, `Sidebar`, `Dashboard` 같은 컴포넌트를 여기에서 조립한다.

### `src/components`

여러 화면에서 재사용할 수 있는 작은 컴포넌트를 모아두는 폴더이다.

예시:

- Header
- Sidebar
- Button
- TodoItem

### `src/pages`

하나의 페이지 단위 컴포넌트를 모아두는 폴더이다.

예시:

- Dashboard
- Todos
- StudyLog
- Memo

## 다음 단계

다음 노트에서는 첫 번째 실습으로 `Header` 컴포넌트를 만들고 `App.jsx`에서 불러와 화면에 표시한다.

다음 파일: `note/02_react_component_basics.md`

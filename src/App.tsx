import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout.tsx'
import GrammarPage from './pages/GrammarPage.tsx'
import MistakesPage from './pages/MistakesPage.tsx'
import MixTestPage from './pages/MixTestPage.tsx'
import MorePage from './pages/MorePage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import PlanPage from './pages/PlanPage.tsx'
import ProgressPage from './pages/ProgressPage.tsx'
import SearchPage from './pages/SearchPage.tsx'
import TensesPage from './pages/TensesPage.tsx'
import TextTypePage from './pages/TextTypePage.tsx'
import TextTypesPage from './pages/TextTypesPage.tsx'
import UnitPage from './pages/UnitPage.tsx'
import VerbPage from './pages/VerbPage.tsx'
import VerbsPage from './pages/VerbsPage.tsx'
import VocabListPage from './pages/VocabListPage.tsx'
import VocabPage from './pages/VocabPage.tsx'
import WritingPage from './pages/WritingPage.tsx'

/** alte Adressen (Lesezeichen) auf die Lernbox umleiten */
function OldVocab() {
  const { id = '' } = useParams()
  return <Navigate to={`/?u=${id}`} replace />
}
function OldTextType() {
  const { id = '' } = useParams()
  return <Navigate to={`/writing/${id}`} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<VocabPage />} />
        <Route path="grammar" element={<GrammarPage />} />
        <Route path="writing" element={<WritingPage />} />
        <Route path="writing/:id" element={<TextTypePage />} />
        <Route path="plan" element={<PlanPage />} />
        <Route path="more" element={<MorePage />} />
        <Route path="unit/:id" element={<UnitPage tab="overview" />} />
        <Route path="unit/:id/exercises" element={<UnitPage tab="exercises" />} />
        <Route path="unit/:id/test" element={<UnitPage tab="test" />} />
        <Route path="vocab" element={<Navigate to="/" replace />} />
        <Route path="vocab/:id" element={<VocabListPage />} />
        <Route path="vocab/:id/cards" element={<OldVocab />} />
        <Route path="vocab/:id/type" element={<OldVocab />} />
        <Route path="tenses" element={<TensesPage />} />
        <Route path="verbs" element={<VerbsPage />} />
        <Route path="verbs/:verb" element={<VerbPage />} />
        <Route path="verb-drill" element={<Navigate to="/grammar?v=verbs" replace />} />
        <Route path="text-types" element={<TextTypesPage />} />
        <Route path="text-types/:id" element={<OldTextType />} />
        <Route path="mistakes" element={<MistakesPage />} />
        <Route path="mix" element={<MixTestPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="grade/:grade" element={<Navigate to="/grammar?v=themes" replace />} />
        <Route path="area/:area" element={<Navigate to="/grammar?v=themes" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1749 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1749 demo

grafico:
	./bin/ara1749 grafico assets/grafico.svg

serve:
	./bin/ara1749 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1749 grafico /tmp/ara1749-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1749-grafico-check.svg
	./bin/ara1749 demo > /dev/null
	./bin/ara1749 plan exemplo/sessao.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
